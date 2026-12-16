import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Month and year of the build, shown on the page as the sheet's revision ("Rev. December 2026").
const revision = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(new Date())

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __REVISION__: JSON.stringify(revision),
  },
  resolve: {
    // `@/` points at src/, e.g. import SectionBar from '@/components/ui/SectionBar'
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
