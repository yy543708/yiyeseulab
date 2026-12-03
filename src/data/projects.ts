// =============================================================
// 프로젝트 목록 데이터
// - 새 프로젝트를 연결하려면 아래 `projectList` 배열에 객체를 하나 추가하세요.
// - 페이지 코드는 수정할 필요가 없습니다. 카드가 자동으로 생성됩니다.
// - 배열 순서대로 화면에 표시됩니다.
// =============================================================

/**
 * 프로젝트 진행 상태
 * - live:        운영 중 (링크로 이동 가능)
 * - in-progress: 개발 중
 * - planned:     계획 단계
 */
export type ProjectStatus = 'live' | 'in-progress' | 'planned';

/** 프로젝트 카드 하나에 필요한 정보 */
export interface Project {
  /** 고유 식별자 (영문 소문자·하이픈 권장, 중복 금지) */
  id: string;
  /** 카드 제목 */
  title: string;
  /** 한두 문장의 짧은 설명 */
  summary: string;
  /** 진행 상태 */
  status: ProjectStatus;
  /**
   * 이동할 주소 (선택)
   * - 외부 사이트: 'https://...'  → 새 탭으로 열림
   * - 같은 사이트 내부 경로: '/projects/my-app/' → 같은 탭에서 열림
   * - 비워 두면 카드가 링크 없이 표시됩니다.
   */
  url?: string;
  /** 사용 기술 등 짧은 태그 (선택) */
  tags?: string[];
}

/** 상태 값을 화면에 표시할 한글 라벨로 바꾸는 표 */
export const projectStatusLabels: Record<ProjectStatus, string> = {
  live: '운영 중',
  'in-progress': '개발 중',
  planned: '계획',
};

// -------------------------------------------------------------
// 프로젝트 목록 (예시 항목입니다. 실제 프로젝트로 교체하세요.)
// -------------------------------------------------------------
export const projectList: Project[] = [
  {
    id: 'ysnote',
    title: 'YSnote',
    summary: '일일, 켈린더 메모 기능이 있는 웹사이트 입니다.',
    status: 'live',
    url: 'https://note.yiyeseul.com',
    tags: ['memo', 'calendar'],
  },
  {
    id: 'graybore',
    title: 'GRAYBORE',
    summary: '수동 장전을 가미한 던전형 2D 탑다운 웹게임 입니다.',
    status: 'live',
    url: 'https://note.yiyeseul.com',
    tags: ['memo', 'calendar'],
  },
  {
    id: 'no-plan',
    title: '프로젝트',
    summary: '아직 추가적인 계획이 없습니다.',
    status: 'planned',
  },
];

/*

export const projectList: Project[] = [
  {
    id: 'ysnote',
    title: 'YSnote',
    summary: '일일, 켈린더 메모 기능이 있는 웹사이트 입니다.',
    status: 'live',
    url: 'https://note.yiyeseul.com',
    tags: ['memo', 'calendar'],
  },
  {
    id: 'sample-in-progress-project',
    title: '예시 프로젝트 B',
    summary: '개발 중인 프로젝트 예시입니다.',
    status: 'in-progress',
    tags: ['App'],
  },
  {
    id: 'sample-planned-project',
    title: '예시 프로젝트 C',
    summary: '아직 계획 단계인 프로젝트 예시입니다.',
    status: 'planned',
  },
];

*/