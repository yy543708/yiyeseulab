// =============================================================
// 테마(라이트/다크) 설정
// - 사용자가 고른 테마를 브라우저(localStorage)에 저장할 때 쓰는 키입니다.
// - <head> 초기화 스크립트와 전환 버튼이 같은 값을 공유합니다.
// =============================================================

export type ThemeName = 'light' | 'dark';

/** localStorage 저장 키 */
export const themeStorageKey = 'site-theme-preference';
