import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.js'

const root = document.getElementById('root');

if(!root){
  throw new Error('null')
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
