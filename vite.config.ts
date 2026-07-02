import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' so the static output works wherever the human deploys it
// (user-site root or a subpath) without a rebuild.
export default defineConfig({
  plugins: [react()],
  base: './',
})
