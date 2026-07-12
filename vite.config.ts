import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this from /neon-nights/ (a project subpath), not the
  // domain root — but the native Capacitor build (npm run cap:sync) needs
  // root-relative paths instead, since it's served from the device's local
  // filesystem. Only the GitHub Actions deploy sets GITHUB_PAGES=true.
  // If a custom domain is added later, change the Pages base back to "/".
  base: process.env.GITHUB_PAGES === 'true' ? '/neon-nights/' : '/',
  plugins: [react(), tailwindcss()],
})
