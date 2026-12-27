import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { cloudflare } from '@cloudflare/vite-plugin'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        // the h-diminished compilewr needs to read classInstance.constructor.name for its output
        // shrug
        keepNames: true
      }
    }
  },
  plugins: [react(), tailwindcss(), cloudflare()],
})
