// =============================================================
// Astro 설정 파일
// - 정적 사이트(HTML)로 빌드되므로 백엔드 없이 어디서든 배포할 수 있습니다.
// - GitHub Pages 등 하위 경로에 배포할 경우 `site`와 `base`를 지정하세요.
//   예) site: 'https://username.github.io', base: '/my-hub'
// =============================================================
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
});
