import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In production we deploy to GitHub Pages under /Sing-It-On/, but local dev
// stays at the root so the mic-enabled localhost URL is clean.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Sing-It-On/' : '/',
  plugins: [react()],
  server: { host: true, port: 5173 },
}))
