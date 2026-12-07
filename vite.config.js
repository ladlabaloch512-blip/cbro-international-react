import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' so the built site works on static hosting in a sub-folder,
// exactly like the original build (relative asset references).
export default defineConfig({
  plugins: [react()],
  base: './',
})
