import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
  
  ],

  server: {
    proxy: {
      '/backend': {
        target: 'http://localhost:8080',

        changeOrigin: true,

        secure: false,

        rewrite: (path) => path.replace(/^\/backend/, ''),
      },
    }
  }


})
