const menuBar = document.querySelector('.menubar');
const menuToggle = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.menu-list');
const desktopMenu = document.querySelector('#desktop-menu');
const goToAbout = document.querySelector('#goto-about');
const goToSkills = document.querySelector('#goto-skills');
const goToProjects = document.querySelector('#goto-projects');
const goToContact = document.querySelector('#goto-contact');
const TopBtn = document.querySelector('#totop-btn');

const THRESHOLD = '200';   // 위로 가기 버튼 나오는 위치
let ticking = false;       // 스크롤시 이벤트 실행 상태 플래그 변수

class State{
   constructor(theme = 'light') {
      this.theme = theme;
   }
}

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

TopBtn.addEventListener('click', () => {
   goToTarget('#hero');
});