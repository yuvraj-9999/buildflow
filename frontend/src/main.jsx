import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

// 🎨 SUPPORTED THEMES — must match @plugin declaration in index.css
const SUPPORTED_THEMES = new Set(["lofi", "corporate", "dark", "nord"]);
const DEFAULT_THEME = "lofi";

// 🎨 INITIALIZE THEME ON APP STARTUP
const initializeTheme = () => {
  const saved = localStorage.getItem("theme");
  // Fallback to default if saved theme is invalid/unregistered
  const theme = saved && SUPPORTED_THEMES.has(saved) ? saved : DEFAULT_THEME;
  document.documentElement.setAttribute("data-theme", theme);
  // Correct any invalid value that may have been stored
  if (theme !== saved) localStorage.setItem("theme", theme);
};

initializeTheme();


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
