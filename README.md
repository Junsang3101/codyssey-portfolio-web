# 나를 소개하는 웹페이지 처음부터 만들기

## 0. 프로젝트 개요
웹 개발 기초 언어 HTML, CSS, JavaScript 및 외부 라이브러리 없이 웹을 만들어  
단순히 화면을 그리는게 아니라 "사용자 이벤트 → DOM 조작 → 화면 변화"가 연결되는 웹의 동작 원리를 이해한다.
  
GitHub Page 링크 : 
[https://junsang3101.github.io/codyssey-portfolio-web](https://junsang3101.github.io/codyssey-portfolio-web/)

## 1. 개발 환경

| 항목 | |
| --- | --- | 
| 운영체제 | Windows 11 Pro |
| IDE | Visual Studio Code |
| 사용 언어 | HTML, CSS, JavaScript |

## 2. 프로젝트 구조
``` text
├──evidence
│
│  README.md
│  index.html
├──images
├──css
│  └─style.css
└──js
    └─main.js
```

## 3. 과제 목표
- 시멘틱 태그를 왜 사용하는지 알고 웹 구조를 설계하기
- `CSS` 에서 `flex`와`grid`의 차이 알기
- `querySelector`로 DOM을 선택하고, `addEventListener`로 이벤트 연결
- 화살표 함수(콜백 함수)의 역할 이해하고 적절히 잘 사용
- `fetch`와 `async`/`await`, 비동기 데이터에 대한 이해
- 상태 렌더링 흐름에 대한 이해

## 4. 기능 요구사항
아래 자세히 기술하였음
- [x] 1. 프로젝트 기본 구성
- [x] 2. HTML 구조 (시맨틱 마크업) 
- [x] 3. CSS 스타일링 (레이아웃 & 반응형) 
- [x] 4. JavaScript 기초 (DOM & 이벤트)
- [x] 6. 폼 UX
- [x] 7. ES6+ 문법 & 배열 메서드
- [x] 8. 비동기 처리 & API 연동 - 로딩+etc 구현 필요
- [x] 9. 상태 관리 패턴 
- [x] 10. 배포
- [x] 보너스 과제

### 4-1. 프로젝트 기본 구성
프로젝트 최소 구성 요건에 맞춰  
`index.html`, `css/style.css`, `js/`, `images/`를 포함하여 구성하였습니다.  
VS Code 에 `Live Server - Ritwick Dey`를 설치해 `Open With Live Server` 기능으로 개발하였습니다.

### 4-2. HTML 구조 (시맨틱 마크업) 
- [x] `div`태그로만 감싸지 않고 `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 같은 시멘틱 태그를 적극 사용했습니다.  
- [x] 네비게이션(햄버거 메뉴)에 앵커 링크를 또한 달았고, 이미지엔 alt로 설명을 적어놓았습니다.  
- [x] 폼 요소 `label`와 `input`간에 알맞게 연결하였습니다.

### 4-3. CSS 스타일링 (레이아웃 & 반응형) 
- [x] 외부 스타일 시트 `css/style.css`를 사용하였으며,  
`CSS` 변수를 활용해 색상 폰트 등을 사용하였고 간격은 개별로 관리하고, 스타일 클래스(background, surface, hover-bubble 등)을 태그 클래스에 넣어 유지보수가 쉽고 재사용성과 일관성을 높일 수 있습니다.  
- [x] 다크모드용 `[data-theme="dark"]`를 정의하였습니다.  
- [x] 네비게이션(햄버거 메뉴) 는 `flex` project 카드는 `grid`로 요구사항에 맞췄습니다. 단순 정렬엔 `flex`를 사용하였고, 가짓수가 많아 2차원 정렬이 필요한 경우여서 `grid`를 사용하였습니다.
- [x] 기본적으로 모바일 퍼스트로 작성한 후 `@media`를 활용해 `768px`, `1024px` 를 브레이크 포인트로 잡아 놨습니다. 모바일을 기본으로 두고 크기에 따라 테블릿 데스크톱으로 변경하는 이유는 모바일은 화면이 작아 그릴게 적지만 데스크탑은 더 많고 복잡해 단순한 모바일을 먼저 작성합니다
- [x] 마우스를 올려놨을 시(hover) 및 project 카드의 그림자 시각효과도 구현하였습니다.  
- [x] 반응형 디자인으로 네비게이션 모양은 바꾸지 않고 `grid-template-columns` 나 `flex-direction` 를 사용하여 디자인을 변경하였습니다.

구현 예시
| 모바일 퍼스트 | width:1024px 이상 (데스크톱) |
| --- | --- | 
| ![모바일/태블릿](evidence/hero.png) | ![데스크톱](evidence/desktop-hero.png) |

### 4-4. JavaScript 기초 (DOM & 이벤트)
- [x] `var` 대신 `const`, `let`으로 구현하였고, 인라인으로 JavaScript를 집어넣지 않고 `defer`하였습니다.  
- [x] `onclick` 속성이 아닌 `addEventListener`로 이벤트를 연결해 햄버거 버튼 + a 를 구현하여 `onclick` 과 다르게 핸들러를 여러개 달아 기능을 관리할 수 있습니다.

### 4-5. 인터랙션 구현
- [x] `classList.toggle('active')`를 활용해 햄버거 버튼을 구현함
- [x] 네비게이션 메뉴 클릭 시 부드럽게 이동
- [x] 300px 이상 내릴 시 위로가기 버튼이 나타남
- [x] 일정 스크롤 내리면 메뉴(햄버거)의 배경색이 사라짐 
- [x] 다크모드 구현 및 로컬 스토리지에 저장해 새로고침 후 유지  

위로가기 버튼이 생기고, 햄버거 버튼의 배경이 사라집니다. 
| 맨 위 | 스킬 섹션 |
| --- | --- | 
| ![맨 위](evidence/hero.png) | ![스킬 섹션](evidence/skills.png) |


### 4-6. 폼 UX
- [x] Contact 섹션에 문의 폼이 존재
- [x] 필수값 검증이 존재 (required)
- [x] 이메일 형식 검증이 존재한다.
- [x] 에러 메시지가 입력 필드 위에 표시된다.
- [x] 제출 시 `event.preventDefault()`로 새로고침을 방지하고, 성공 메시지를 표시한다.

### 4-7. ES6+ 문법 & 배열 메서드
- [x] 화살표 함수를 적절히 사용해 콜백함수를 만들지 않고 구현하였다.
- [x] 템플릿 리터럴(`${var}`)을 활용해 프로젝트 섹션에 프로젝트 카드를 동적으로 생성하였다.
- [x] 프로젝트 섹션에서 저장소 데이터를 받아와 구조할당해서 프로젝트 카드를 `renderProjectCards()`함수로 프로젝트 카드를 그렸다.
- [x] 배열 메소드 `map`으론 배열에서 원하는 요소만 꺼내고 수정하며 `fitler`로 가져온 저장소에서 원하는 저장소만 고르고, `forEach`로 저장소에 사용한 언어를 정리하는데 사용하였다.


### 4-8. 비동기 처리 & API 연동
- [x] `async` 키워드를 통해 `fetch` 함수들에서 `await`할 수 있게하였고, 엔드포인트를 `https://api.github.com/users/junsang3101/repos`로 지정하였습니다.  
- [x] project 카드를 불러오는 코드를 `try/catch`로 감싸 예외처리를 하였습니다.  

### 4-9. 상태 관리 패턴
`이벤트 -> 상태 변경 -> 화면 업데이트` 예시 3가지
1. 다크 모드 토글 → 테마 상태 변경 → 전체 화면 스타일 변경   
테마 정보를 `state` 상태 테이블에 저장하고 `toggleTheme()`, `applyTheme()` 등 여러 함수들을 만들고, `localStorage`의 `setItem()`, `getItem()` 메소드를 활용해 테마를 한 번 토글하면 저장/불러오기를 통해 새로고침해도 테마가 유지되도록 구현하였다.
2. API 호출 → 로딩/성공/에러 상태 변경 → Projects 섹션 렌더링 변경  
프로젝트 관련 상태를 `state` 상태 테이블에 저장하고 상태에 따라 화면을 `renderProject()` 함수로 렌더하게 하였다.
3. 폼 입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김  
폼 입력 시 유효성 검사 후 에러 메시지 표시/숨김은 아니고 `textContent`로 보이고 안보이고 설정하였음  

상태를 전역 변수가 아니라 `const State {}` 로 구현했는데 이러면 데이터를 한곳에 묶어 관리가 편하기도 하지만 무엇보다 굴로벌 변수관 다르게 범위(scope)를 `import`/`export`로 관리할 수 있어 좋다.

### 4-10. 배포
- [x] `GitHub Pages로 배포하였다 `https://junsang3101.github.io/codyssey-portfolio-web`
- [x] 배포된 URL에서 모든 기능이 정상 작동
- [x] 반응형 레이아웃
- [x] 인터랙션 (햄버거 메뉴, 다크 모드, 스크롤 등)
- [x] `GitHub Api` 연동
- [x] 폼 유효성 검사
- [x] README에 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷

### 보너스 과제
- [x] 상태 테이블에 프로젝트 섹션의 정보를 저장하고 (`allLanguages`, `selectedLanguages` 등) `allLanguages`의 목록에서 필터 상호작용 시  항목을 가져와 `selectedLanguages`에 넣어 목록을 다시 렌더링합니다.  
![전송 결과](evidence/filter.png)

- [x] 타이핑 효과 `.textcontents()` 메소드로 DOM 요소를 `async`, `await`와 `promise` 객체를 이용해 타임아웃으로 딜레이를 구현해 타이핑을 구현하였습니다.
- [x] 폼 실제 전송
![전송 결과](evidence/formspree.png)
- [x] 시스템 다크 모드 감지 - 다크 모드 전환 버튼을 누르지 않으면 os설정에 따라 실시간으로 바뀝니다. (light-dark() 사용)