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
const contactForm = document.querySelector('#contact-form');
const TopBtn = document.querySelector('#totop-btn');

const USER_NAME = 'Junsang3101'
const THRESHOLD = 300;   // 위로 가기 버튼 나오는 위치
let ticking = false;       // 스크롤시 이벤트 실행 상태 플래그 변수

const State = {
   theme: 'none', // 'none' | 'light' | 'dark'
};

function getSystemTheme() {
   const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
   return isDark ? 'dark' : 'light';
}

function applyTheme() { 
   if (State.theme === 'dark' || State.theme === 'light') {
      html.dataset.theme = State.theme;
   } else {
      delete html.dataset.theme;
   }
}

function setThemeImg() {
   const effectiveTheme = State.theme === 'none' ? getSystemTheme() : State.theme;
   themeImg.src = effectiveTheme === 'dark'
      ? 'images/sun-light.svg'
      : 'images/half-moon.svg';
}

function initTheme() {
   const savedTheme = localStorage.getItem('theme');
   if (savedTheme === 'light' || savedTheme === 'dark') {
      State.theme = savedTheme;
   }
   applyTheme();
   setThemeImg();
}

function toggleTheme() {
   const baseTheme = State.theme === 'none' ? getSystemTheme() : State.theme;
   State.theme = baseTheme === 'dark' ? 'light' : 'dark';

   localStorage.setItem('theme', State.theme);
   applyTheme();
   setThemeImg();
}

function clearTheme() {
   State.theme = 'none';
   localStorage.removeItem('theme');
   applyTheme();
   setThemeImg();
}

// 초기 복원
initTheme();

// 테마 토글 버튼
themeToggleBtn.addEventListener('click', toggleTheme);

// 메뉴 토글 버튼
menuToggle.addEventListener('click', () => {
   menuList.classList.toggle('active');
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
   
   if (y<=THRESHOLD) {
      TopBtn.style.display = 'none';
      menuBar.style.background = 'var(--bg)';
   } else {
      TopBtn.style.display = 'block';
      menuBar.style.background = 'transparent';
   }
   ticking = false;
};

// 위로가기 버튼
TopBtn.addEventListener('click', () => {
   goToTarget('#hero');
});

// contact 폼
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
})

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