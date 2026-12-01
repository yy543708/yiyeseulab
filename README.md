# My Hub

여러 프로젝트로 연결되는 개인 허브 홈페이지입니다.
[Astro](https://astro.build)로 만든 **정적 사이트**라 백엔드 없이 어디서든 배포할 수 있습니다.

## 실행 방법

```powershell
npm install      # 처음 한 번만
npm run dev      # 개발 서버 (http://localhost:4321)
npm run build    # dist/ 폴더에 정적 파일 생성
npm run preview  # 빌드 결과 미리보기
```

## 폴더 구조

```
src/
├─ config/
│  ├─ site.ts              ← 사이트 이름·문구·연락처
│  └─ theme.ts             ← 테마 저장 키
├─ data/projects.ts        ← ★ 프로젝트 목록 (여기만 고치면 카드가 추가됨)
├─ styles/
│  ├─ tokens.css           ← 색상·간격·글꼴·배경 이미지 등 디자인 값
│  └─ global.css           ← 전역 기본 스타일 (종이 질감 배경 포함)
├─ assets/paper-texture.webp ← 종이 질감 배경 타일 (1200px, 이음매 없음)
├─ layouts/BaseLayout.astro← 모든 페이지 공통 틀 (head, 테마 초기화, 헤더, 푸터)
├─ components/
│  ├─ SiteHeader.astro     ← 상단 헤더 (사이트 이름 + 테마 버튼)
│  ├─ ThemeToggle.astro    ← 라이트/다크 모드 전환 버튼
│  ├─ BackgroundSignature.astro ← 화면에 고정된 서명 이미지
│  ├─ SiteFooter.astro     ← 하단 푸터
│  ├─ ProjectGrid.astro    ← 프로젝트 카드 격자
│  └─ ProjectCard.astro    ← 프로젝트 카드 1개
└─ pages/index.astro       ← 메인 페이지
public/                    ← 그대로 복사되는 파일 (파비콘, 서명 SVG 등)
tools/make-paper-tile.cjs  ← 종이 사진 → 반복 티 안 나는 배경 타일 생성 스크립트
```

## 새 프로젝트 연결하기

`src/data/projects.ts`의 `projectList` 배열에 항목을 하나 추가합니다.

```ts
{
  id: 'my-new-app',                  // 고유 ID (중복 금지)
  title: '새 앱',
  summary: '한두 문장 설명',
  status: 'live',                    // 'live' | 'in-progress' | 'planned'
  url: 'https://my-new-app.com',     // 생략하면 링크 없는 카드
  tags: ['React', 'Game'],           // 선택
},
```

- `url`이 `http`로 시작하면 새 탭으로, `/projects/...`처럼 내부 경로면 같은 탭으로 열립니다.
- 프로젝트를 이 사이트 안에 직접 넣고 싶다면 `public/projects/<이름>/` 폴더에 빌드된 파일을 두고
  `url: '/projects/<이름>/'`로 연결하면 됩니다.

## 디자인 규칙

| 구분 | 색상 | 용도 |
| --- | --- | --- |
| 주 색상 | 연보라 `#b9a5e6` (+ 같은 계열 밝기 단계) | 강조, 배지, 테두리 |
| 추가 색상 1 | 종이색 `#f5f3f0` | 배경 (종이 질감 이미지의 평균색) |
| 추가 색상 2 | 짙은 회색 `#2a2735` | 글자 |

- 모든 색상은 `src/styles/tokens.css`에서만 정의합니다. 컴포넌트는 `--color-*` 역할 변수만 사용하세요.
- 테마는 `<html data-theme="light|dark">`로 결정되며, 헤더 버튼 선택은 브라우저에 저장됩니다.
  저장된 선택이 없으면 OS 설정을 따릅니다.
- 다크 모드(밤 바닷가)는 새 색을 추가하지 않고 배경/글자 색의 역할만 바꿉니다.
- 배경은 종이 질감 타일(`src/assets/paper-texture.webp`)을 원본 크기(1200px)로 반복합니다.
  확대하지 않으므로 화질이 깨지지 않습니다.

### 배경 종이 타일 다시 만들기

다른 질감 사진으로 바꾸고 싶을 때:

```powershell
npm run make:paper-tile -- <원본 이미지 경로> src/assets/paper-texture.webp 1200
```

스크립트는 ① 큰 명암 얼룩을 없애고 ② 원본에서 무작위 조각을 회전·반전해 부드럽게 겹쳐 붙이며
③ 가장자리를 반대편과 이어 붙여 이음매 없는 큰 타일을 만듭니다. 그래서 반복이 눈에 띄지 않습니다.
마지막 숫자(타일 크기)를 바꿨다면 `tokens.css`의 `--paper-texture-size`도 같은 값으로 맞추세요.
- 애니메이션은 150ms 이하의 짧은 전환(호버 등)만 사용합니다.

## 배포

`npm run build` 후 생성된 `dist/` 폴더를 GitHub Pages, Netlify, Vercel, Cloudflare Pages 등에 올리면 됩니다.
하위 경로(예: `username.github.io/my-hub`)에 배포할 경우 `astro.config.mjs`에 `site`, `base`를 설정하세요.
