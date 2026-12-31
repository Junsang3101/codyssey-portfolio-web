const html = document.documentElement;

const heroContents = document.querySelectorAll('.hero-contents');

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
const projectsFiltersEl = document.querySelector('#projects-filters');
const projectsStatusEl = document.querySelector('#projects-status');

const contactForm = document.querySelector('#contact-form');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const result = document.querySelector('#form-result');

const TopBtn = document.querySelector('#totop-btn');

const USER_NAME = 'Junsang3101';
const THRESHOLD = 300;   // 위로 가기 버튼 나오는 위치
let ticking = false;       // 스크롤시 이벤트 실행 상태 플래그 변수

const State = {
   theme: 'none',    // none, light, dark
   projects: {
      status: 'idle',            // 'idle' | 'loading' | 'success' | 'error'
      items: [],                 // { name, description, top3Lang: string[] }
      allLanguages: [],          // 중복 제거된 전체 언어 목록
      selectedLanguages: [],     // 선택된 필터 언어 목록
      error: '',
      requestId: 0,
   },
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

// hero 타이핑
async function heroTyping() {
   heroContents.textContent = "";

   const line1 = "안녕하세요, ";
   const line2 = "개발자 ";
   const line3 = "배준상입니다. ";
   const length1 = line1.length;
   const length2 = line2.length;
   const length3 = line3.length;
   const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


   let temp;
   temp = line1 ?? "";
   for (let i = 0; i<length1; i++) {
     heroContents[0].textContent = temp.slice(0, i);
      await delay(60);
   }
   temp = line2 ?? "";
   for (let i = 0; i<length2; i++) {
      heroContents[1].textContent = temp.slice(0, i);
      await delay(60);
   }
   temp = line3 ?? "";
   for (let i = 0; i<length3; i++) {
      heroContents[2].textContent = temp.slice(0, i);
      await delay(60);
   }
}
heroTyping();

// hero 섹션 바로가기 버튼
function goToTarget(selector) {
   const target = document.querySelector(selector);
   target.scrollIntoView({ behavior: 'smooth' });
}
goToAbout.addEventListener('click', () => { goToTarget('#about'); });
goToSkills.addEventListener('click', () => { goToTarget('#skills'); });
goToProjects.addEventListener('click', () => { goToTarget('#projects'); });
goToContact.addEventListener('click', () => { goToTarget('#contact'); });

// 스크롤 관련 함수
window.addEventListener('scroll', () => {
   if (!ticking) {
      requestAnimationFrame(updateOnScroll);
      ticking = true;
   }
}, { passive: true });

function updateOnScroll() {
   const y = window.scrollY;

   if (y <= THRESHOLD) {
      TopBtn.style.display = 'none';
      menuBar.style.background = 'var(--bg)';
   } else {
      TopBtn.style.display = 'block';
      menuBar.style.background = 'transparent';
   }
   ticking = false;
}

// 위로가기 버튼
TopBtn.addEventListener('click', () => {
   goToTarget('#hero');
});

// contact 폼
contactForm.addEventListener('submit', async (e) => {
   e.preventDefault();

   const name = contactForm.name.value.trim();
   const email = contactForm.email.value.trim();
   const message = contactForm.message.value.trim();

   nameError.textContent = name ? '' : '이름을 입력하세요.';
   emailError.textContent = !email
      ? '이메일을 입력하세요.'
      : !email.includes('@') ? '이메일 형식이 아닙니다.' : '';
   messageError.textContent = message ? '' : '메시지를 입력하세요.';

   if (nameError.textContent || emailError.textContent || messageError.textContent) {
      result.textContent = '';
      return;
   }

   result.textContent = '전송 중...';

   try {
      const res = await fetch('https://formspree.io/f/mdezjzvy', {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
         },
         body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error('전송 실패');

      result.textContent = '전송 완료!';
      contactForm.reset();
   } catch (err) {
      result.textContent = '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.';
   }
});



// git api 관련
function getFilteredProjects() {
   const { items, selectedLanguages } = State.projects;
   if (selectedLanguages.length === 0) return items;

   return items.filter(({ top3Lang = [] }) =>
      top3Lang.some((lang) => selectedLanguages.includes(lang))
   );
}

function toggleLanguageFilter(lang) {
   const { selectedLanguages } = State.projects;
   const exists = selectedLanguages.includes(lang);

   State.projects.selectedLanguages = exists
      ? selectedLanguages.filter((item) => item !== lang)
      : [...selectedLanguages, lang];

   renderProjectsSection();
}

function renderLanguageFilters() {
   if (!projectsFiltersEl) return;

   const { allLanguages, selectedLanguages, status } = State.projects;
   if (status !== 'success' || allLanguages.length === 0) {
      projectsFiltersEl.innerHTML = '';
      return;
   }

   projectsFiltersEl.innerHTML = allLanguages
      .map((lang) => {
         const isActive = selectedLanguages.includes(lang) ? 'active' : '';
         return `<button type="button" class="filter-btn ${isActive}" data-lang="${lang}">${lang}</button>`;
      })
      .join('');
}

function renderProjectCards(items) {
   const container = document.querySelector('#projects-container');
   if (!container || !Array.isArray(items)) return;

   if (items.length === 0) {
      container.innerHTML = '<p class="p-element font">선택한 언어에 맞는 프로젝트가 없습니다.</p>';
      return;
   }

   container.innerHTML = items
      .map(({ name, description, top3Lang = [] }) => {
         const langTags = [0, 1, 2]
            .map((i) => `<p class="lang-item p-element font">${top3Lang[i] ?? ''}</p>`)
            .join('');

         return `
            <article class="${name} project-card container hover-bubble shadow">
               <p class="p-element font">${name ?? ''}</p>
               <p class="p-element font"><br>${description ?? '설명 없음'}</p>
               <div class="lang-list surface">${langTags}</div>
            </article>
         `;
      })
      .join('');
}

function renderProjectsStatus() {
   const container = document.querySelector('#projects-container');
   const { status, error } = State.projects;

   if (projectsStatusEl) {
      if (status === 'loading') {
         projectsStatusEl.textContent = '로딩중...';
         projectsStatusEl.style.display = 'block';
      } else if (status === 'error') {
         projectsStatusEl.textContent = error;
         projectsStatusEl.style.display = 'block';
      } else {
         projectsStatusEl.textContent = '';
         projectsStatusEl.style.display = 'none';
      }
   }

   if (status === 'loading' || status === 'error') {
      if (container) container.innerHTML = '';
      loadBtn.disabled = status === 'loading';
      loadBtn.textContent = status === 'loading' ? '불러오는 중...' : '재시도';
      return;
   }

   loadBtn.disabled = false;
   if (status === 'success') {
      loadBtn.textContent = '새로고침';
   }
}

function renderProjectsSection() {
   renderProjectsStatus();
   renderLanguageFilters();

   if (State.projects.status === 'success') {
      renderProjectCards(getFilteredProjects());
   }
}

async function fetchUserRepos() {
   const res = await fetch(`https://api.github.com/users/${USER_NAME}/repos`);
   if (!res.ok) {
      throw new Error('에러:저장소 불러오기 실패');
   }
   return await res.json();
}

async function fetchTop3Lang(user, repo) {
   const res = await fetch(`https://api.github.com/repos/${user}/${repo}/languages`);
   if (!res.ok) {
      throw new Error('에러:탑랭3불러오기 실패');
   }

   const data = await res.json();
   const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
   return entries.slice(0, 3).map(([lang]) => lang);
}

async function loadProjects() {
   const currentId = ++State.projects.requestId;
   State.projects.status = 'loading';
   State.projects.error = '';
   renderProjectsSection();

   try {
      const repos = await fetchUserRepos();
      if (currentId !== State.projects.requestId) return;

      const slicedRepos = repos.slice(0, 6);

      const items = await Promise.all(
         slicedRepos.map(async (repo) => {
            const top3Lang = await fetchTop3Lang(USER_NAME, repo.name);
            const desc = repo.description ?? '';
            const shortDesc = desc.length > 20 ? `${desc.slice(0, 20)}...` : desc;

            return {
               name: repo.name,
               description: shortDesc,
               top3Lang,
            };
         })
      );

      if (currentId !== State.projects.requestId) return;

      const langSet = new Set();
      items.forEach(({ top3Lang = [] }) => {
         top3Lang.forEach((lang) => {
            if (lang) langSet.add(lang);
         });
      });

      State.projects.items = items;
      State.projects.allLanguages = Array.from(langSet).sort();
      State.projects.selectedLanguages = State.projects.selectedLanguages.filter((lang) =>
         langSet.has(lang)
      );
      State.projects.status = 'success';
   } catch (err) {
      if (currentId !== State.projects.requestId) return;
      State.projects.items = [];
      State.projects.allLanguages = [];
      State.projects.status = 'error';
      State.projects.error = err.message || '에러:저장소 불러오기 실패';
   }

   renderProjectsSection();
}

if (projectsFiltersEl) {
   projectsFiltersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      toggleLanguageFilter(btn.dataset.lang);
   });
}

loadBtn.addEventListener('click', loadProjects);
