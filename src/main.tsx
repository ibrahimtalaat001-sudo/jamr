import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { OrderProvider } from '@/order/OrderProvider'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <OrderProvider>
        <App />
      </OrderProvider>
    </LanguageProvider>
  </StrictMode>,
)
