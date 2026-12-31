import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { registerWebMCPTools } from './utils/webmcp'

const fontLink = document.getElementById('google-fonts-css') as HTMLLinkElement | null;
if (fontLink) {
  fontLink.media = 'all';
}

registerWebMCPTools();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
