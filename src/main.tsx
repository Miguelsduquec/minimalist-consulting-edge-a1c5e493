
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Load Calendly script
const script = document.createElement('script');
script.src = 'https://assets.calendly.com/assets/external/widget.js';
script.async = true;
document.head.appendChild(script);

createRoot(document.getElementById("root")!).render(<App />);
