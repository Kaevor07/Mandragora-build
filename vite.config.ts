import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The site is served by GitHub Pages at https://kaevor07.github.io/Mandragora-build/
  // so every generated path must start with this sub-folder.
  base: '/Mandragora-build/',
})
