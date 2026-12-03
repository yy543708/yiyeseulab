// =============================================================
// 사이트 전역 설정
// - 사이트 이름, 소개 문구, 연락처 링크를 한곳에서 관리합니다.
// - 텍스트를 바꾸고 싶을 때는 이 파일만 수정하면 됩니다.
// =============================================================

/** 푸터 등에 표시할 외부 연락처 링크 하나의 형태 */
export interface ContactLink {
  label: string;
  href: string;
}

export const siteConfig = {
  /** 헤더 왼쪽과 브라우저 탭에 표시되는 사이트 이름 */
  siteName: 'Yiyeseul\'s Lab',

  /** 검색 엔진 및 공유 미리보기에 쓰이는 사이트 설명 */
  siteDescription: 'Yiyeseul\'s lab',

  /** 첫 화면(히어로) 문구 */
  heroTitle: '프로젝트',
  heroSubtitle: 'contact@yiyeseul.com',

  /** 소개 섹션 문구 (문단 단위 배열) */
  aboutParagraphs: [
    '안녕하세요. 이곳은 제가 만드는 프로젝트들을 모아 두는 공간입니다.',
    '새 프로젝트가 생기면 이 페이지에 하나씩 추가해 나갈 예정입니다.',
  ],

  /** 푸터 연락처 링크: 필요한 항목만 남기거나 추가하세요. */
  contactLinks: [
    { label: 'GitHub', href: 'https://github.com/yy543708/' },
    { label: 'Email', href: 'mailto:contact@yiyeseul.com' },
  ] satisfies ContactLink[],
} as const;
