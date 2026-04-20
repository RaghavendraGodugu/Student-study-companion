import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { StudyProvider } from './context/StudyContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <StudyProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StudyProvider>
    </AuthProvider>
  </StrictMode>,
)
