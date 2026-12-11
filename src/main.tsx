import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { sites } from './sites'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App site={sites[__SITE__]} />
  </StrictMode>,
)
