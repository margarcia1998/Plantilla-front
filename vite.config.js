import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react({
    template: {
      transformAssetUrls: {
          base:null,
          includeAbsolute: false,
      },
  },
  }
  )],
  base: './', // Usar rutas relativas para que funcione en cualquier subdirectorio
})
