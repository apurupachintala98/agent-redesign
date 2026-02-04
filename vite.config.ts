import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    allowedHosts: ['sb-6lf6b45t1kk6.vercel.run', 'localhost', '127.0.0.1'],
  },
})
