import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// أي طلب بيبدأ بـ /api بيتحول للسيرفر بتاعنا (port 8787)
const api = { '/api': 'http://localhost:8787' }

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: api },
  preview: { proxy: api },
})
