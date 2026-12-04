import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Le site est servi par GitHub Pages sous https://kaevor07.github.io/Mandragora-build/
  // Tous les chemins générés doivent donc commencer par ce sous-dossier.
  base: '/Mandragora-build/',
})
