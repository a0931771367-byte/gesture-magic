import { defineConfig } from 'vite';

// base: './' 讓同一份建置可以放在 GitHub Pages 子路徑（/gesture-magic/）或任何靜態主機。
// public/ 內的檔案原封不動複製：public/data/*.json（資料表）、public/legacy/（舊版原型）、public/assets/（美術）。
export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
  server: { host: true },
  test: { include: ['tests/**/*.test.js'], environment: 'node' },
});
