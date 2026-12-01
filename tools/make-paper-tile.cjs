// 종이 이미지 → 반복이 눈에 띄지 않는 큰 이음매 없는 타일 생성
// 1) 큰 명암 얼룩(저주파) 제거: 타일 반복이 드러나는 주원인
// 2) 원본에서 무작위 조각을 잘라 회전·반전 후 가장자리를 부드럽게 겹쳐 붙임 (텍스처 봄빙)
// 3) 캔버스 가장자리를 넘어가는 조각은 반대편에 이어 붙여(토러스) 이음매가 없게 함
// 사용법: node make-paper-tile.cjs <입력> <출력> [타일크기]
const sharp = require('sharp');
const [inputPath, outputPath, tileSizeArg] = process.argv.slice(2);
const TILE_SIZE = Number(tileSizeArg ?? 1200);
const PATCH_SIZE = 200;
const FEATHER = 48;

// 재현 가능한 난수
let seed = 20261201;
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

(async () => {
  const { data, info } = await sharp(inputPath).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const blurred = await sharp(data, { raw: { width: W, height: H, channels: 3 } }).blur(40).raw().toBuffer();

  // 채널 평균
  const mean = [0, 0, 0];
  for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) mean[c] += data[i * 3 + c];
  for (let c = 0; c < 3; c++) mean[c] /= W * H;

  // 1) 저주파 제거: 원본 - 흐린 원본 + 평균
  const flat = new Float32Array(W * H * 3);
  for (let i = 0; i < W * H * 3; i++) flat[i] = data[i] - blurred[i] + mean[i % 3];

  const sample = (x, y, c) => flat[(y * W + x) * 3 + c];

  // 2) 캔버스: 먼저 평탄화된 원본을 반복으로 깔아 빈칸 방지
  const canvas = new Float32Array(TILE_SIZE * TILE_SIZE * 3);
  for (let y = 0; y < TILE_SIZE; y++)
    for (let x = 0; x < TILE_SIZE; x++)
      for (let c = 0; c < 3; c++) canvas[(y * TILE_SIZE + x) * 3 + c] = sample(x % W, y % H, c);

  // 조각 가장자리 부드러운 가중치
  const smooth = (t) => t * t * (3 - 2 * t);
  const edgeWeight = (i) => smooth(Math.min(1, Math.min(i, PATCH_SIZE - 1 - i) / FEATHER));

  const patchCount = Math.ceil((TILE_SIZE / (PATCH_SIZE - FEATHER)) ** 2 * 2.2);
  for (let p = 0; p < patchCount; p++) {
    const sx = Math.floor(random() * (W - PATCH_SIZE));
    const sy = Math.floor(random() * (H - PATCH_SIZE));
    const dx = Math.floor(random() * TILE_SIZE);
    const dy = Math.floor(random() * TILE_SIZE);
    const rotation = Math.floor(random() * 4);
    const mirror = random() < 0.5;
    for (let py = 0; py < PATCH_SIZE; py++) {
      for (let px = 0; px < PATCH_SIZE; px++) {
        // 회전·반전된 원본 좌표
        let u = mirror ? PATCH_SIZE - 1 - px : px, v = py;
        for (let r = 0; r < rotation; r++) [u, v] = [PATCH_SIZE - 1 - v, u];
        const alpha = edgeWeight(px) * edgeWeight(py);
        if (alpha <= 0) continue;
        const tx = (dx + px) % TILE_SIZE, ty = (dy + py) % TILE_SIZE; // 토러스 이어 붙이기
        const ci = (ty * TILE_SIZE + tx) * 3;
        for (let c = 0; c < 3; c++) canvas[ci + c] = canvas[ci + c] * (1 - alpha) + sample(sx + u, sy + v, c) * alpha;
      }
    }
  }

  const output = Buffer.alloc(TILE_SIZE * TILE_SIZE * 3);
  for (let i = 0; i < output.length; i++) output[i] = Math.max(0, Math.min(255, Math.round(canvas[i])));
  await sharp(output, { raw: { width: TILE_SIZE, height: TILE_SIZE, channels: 3 } })
    .webp({ quality: 90, smartSubsample: true })
    .toFile(outputPath);
  console.log('mean color', mean.map((v) => Math.round(v)), 'patches', patchCount, 'saved', outputPath);
})();
