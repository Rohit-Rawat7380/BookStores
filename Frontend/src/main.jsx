import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './Context/AuthProvider.jsx'
import { BrowserRouter } from 'react-router'


createRoot(document.getElementById('root')).render(
       <AuthProvider>
    <div className='dark:bg-slate-600 dark:text-white'>
       <App />
   </div>
   </AuthProvider>
  
)
