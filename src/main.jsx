import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Archivo with its width axis (62–125%), self-hosted.
import '@fontsource-variable/archivo/wdth.css'
import '@/styles/index.css'
import App from '@/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
