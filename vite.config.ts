import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 로컬 개발에서 실제 API 를 CORS 없이 쓰기 위한 프록시 (VITE_API_URL=/__api 로 실행할 때만 사용, vite dev 전용)
  server: {
    proxy: {
      '/__api': {
        target: 'https://api.lunatalk.co.kr',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/__api/, ''),
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        // 자주 안 바뀌는 라이브러리를 따로 묶어 배포 후에도 브라우저 캐시를 재사용한다
        manualChunks: {
          react: ['react', 'react-dom', 'react-router'],
          query: ['@tanstack/react-query', 'axios'],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
