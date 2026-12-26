import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { startCounting } from './lib/visits'
import './styles/global.css'

startCounting()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
