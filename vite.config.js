import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: { assetsInlineLimit: process.env.VITE_PREVIEW ? 100000000 : 4096 },
})
