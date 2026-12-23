import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import Inspect from 'vite-plugin-inspect'
import devtoolsJson from 'vite-plugin-devtools-json'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    Inspect(),
    devtoolsJson(),
  ],
})