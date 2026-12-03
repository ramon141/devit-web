import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import dayjs from 'dayjs'
import 'dayjs/locale/it'
import 'dayjs/locale/pt'
import './styles/index.css'
import i18n from './i18n'
import App from './app/App.tsx'
import { initVitals } from './shared/lib/vitals'

dayjs.locale(i18n.language)
i18n.on('languageChanged', (lng) => dayjs.locale(lng))

initVitals()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
