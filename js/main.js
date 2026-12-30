const html = document.documentElement;
const menuBar = document.querySelector('.menubar');
const menuToggle = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.menu-list');
const desktopMenu = document.querySelector('#desktop-menu');
const themeToggleBtn = document.querySelector('.theme-toggle');
const themeImg = document.querySelector('#theme-img');
const goToAbout = document.querySelector('#goto-about');
const goToSkills = document.querySelector('#goto-skills');
const goToProjects = document.querySelector('#goto-projects');
const goToContact = document.querySelector('#goto-contact');
const loadBtn = document.querySelector('#load-btn');
const TopBtn = document.querySelector('#totop-btn');

const USER_NAME = 'Junsang3101'
const THRESHOLD = 300;   // 위로 가기 버튼 나오는 위치
let ticking = false;       // 스크롤시 이벤트 실행 상태 플래그 변수

class State{
   constructor(theme = 'none') {
      this.theme = theme;

      this.setThemeImgOS();
   }

   getSystemTheme() {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return isDark ? 'dark' : 'light';
   }

   setThemeImgOS() {
      const currentTheme = this.getSystemTheme();
      if (currentTheme === "light") {
         themeImg.src = 'images/half-moon.svg';
         themeImg.src = 'images/half-moon.svg';
      } else{
         themeImg.src = 'images/sun-light.svg';
      }
   }

   setThemeImg() {
      if (this.theme === 'none' || this.theme === 'light') {
         themeImg.src = 'images/half-moon.svg';
      } else{
         themeImg.src = 'images/sun-light.svg';
      }
   }

   themeToggle() {
      if (this.theme === 'none') {
         this.theme = this.getSystemTheme();
      } 
      this.theme = (this.theme === 'dark') ? "light" : "dark";
      this.setThemeImg();
      this.applyTheme();
   }

   clearTheme() {
      delete html.dataset.theme;
   }
   
   applyTheme() {
      if (this.theme != 'none') {
         html.dataset.theme = this.theme;
      }
   }
}
let Status = new State();

// 테마 토글 버튼
themeToggleBtn.addEventListener('click', ()=> {
   Status.themeToggle();
})

// 메뉴 토글 버튼
menuToggle.addEventListener('click', () => {
   const isOpen = menuList.style.display === 'flex';

   menuList.style.display = isOpen ? 'none' : 'flex';
});

// hero 섹션 바로가기 버튼
function goToTarget(selector) {
   const target = document.querySelector(selector);
   target.scrollIntoView({ behavior: 'smooth' })
}
goToAbout.addEventListener('click', ()=> { goToTarget('#about'); });
goToSkills.addEventListener('click', ()=> { goToTarget('#skills'); });
goToProjects.addEventListener('click', ()=> { goToTarget('#projects'); });
goToContact.addEventListener('click', ()=> { goToTarget('#contact'); });

// 스크롤 관련 함수
window.addEventListener('scroll', ()=> {
   if (!ticking) {
      requestAnimationFrame(updateOnScroll);
      ticking = true;
   }
}, { passive: true });
function updateOnScroll() {
   const y = window.scrollY;
   // console.log(ticking, y, TopBtn.style.display, THRESHOLD)
   
   TopBtn.style.display = (y>=THRESHOLD) ? 'block':'none';
   ticking = false;
};

// 위로가기 버튼
TopBtn.addEventListener('click', () => {
   goToTarget('#hero');
});

// git api 관련
function renderProjectCards(repos) {
  const container = document.querySelector('#projects-container');
  if (!container || !Array.isArray(repos)) return;

  container.innerHTML = repos
    .map(({ name, description}) => `
      <article class="${name} project-card container hover-bubble shadow">
        <p class="p-element font">${name ?? ''}</p>
        <p class="p-element font"><br>${description ?? '설명 없음'}</p>
      </article>
    `)
    .join('');
}
async function fetchUserRepos() {
   const res = await fetch("https://api.github.com/users/"+USER_NAME+"/repos?");
   if (!res.ok) { throw new Error('저장소를 불러오는데 실패했습니다.') } 
   return await res.json();
}

async function fetchTop3Lang(user, repo) {
   const res = await fetch(`https://api.github.com/repos/${user}/${repo}/languages`);
   if (!res.ok) throw new Error(`요청 실패 ${repo.Status}`);

   const data = await res.json();
   const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
   const top3 = entries.slice(0, 3);
   return 
}

loadBtn.addEventListener('click', async ()=> {
   try {
      const data = await fetchUserRepos();
      const repos = data.map(({ name, description }) => ({
         name,
         description: description ? 
         description.length > 20 ?
         `${description.slice(0, 20)}...` : description : "",
      }))
      for (let i=0; i<6; i++) {
         console.log(repos[i]);
      }
      renderProjectCards(repos);
      loadBtn.textContent = "새로고침";
   } catch (err) {
      loadBtn.textContent = "재시도";
   }
});