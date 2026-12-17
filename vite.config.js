import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// No build, o site é servido pelo GitHub Pages em /Netflix-clone/.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/Netflix-clone/' : '/',
}))
