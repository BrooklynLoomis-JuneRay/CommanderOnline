import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/CommanderOnline/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dashboard: resolve(__dirname, 'src/dashboard.html'),
        project: resolve(__dirname, 'src/project.html'),
      }
    }
  }
})
