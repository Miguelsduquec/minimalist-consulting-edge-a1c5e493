import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initGoogleAds, listenForContactLinkClicks } from './utils/googleAds'

// The prerendered HTML (scripts/prerender-meta.mjs) ships canonical/hreflang tags for search
// engines. Once the app runs, SEOHead manages them per route, so drop the static copies to
// avoid duplicates after in-app navigation or a language switch.
document
  .querySelectorAll('link[rel="canonical"]:not([data-rh]), link[rel="alternate"][hreflang]:not([data-rh])')
  .forEach((element) => element.remove());

initGoogleAds();
listenForContactLinkClicks();

createRoot(document.getElementById("root")!).render(<App />);
