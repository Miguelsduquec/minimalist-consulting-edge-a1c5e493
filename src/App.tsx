import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import CookieConsentBanner from "./components/CookieConsentBanner";
import CookieConsentRouteTracker from "./components/CookieConsentRouteTracker";
import { CookieConsentProvider } from "./components/CookieConsentProvider";
const About = lazy(() => import("./pages/About"));
const AboutD365 = lazy(() => import("./pages/AboutD365"));
const Automate = lazy(() => import("./pages/Automate"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const ContactD365 = lazy(() => import("./pages/ContactD365"));
const Crm = lazy(() => import("./pages/Crm"));
const EditorialCalendar = lazy(() => import("./pages/EditorialCalendar"));
const IntegrationD365 = lazy(() => import("./pages/IntegrationD365"));
const Migration = lazy(() => import("./pages/Migration"));
const PowerApps = lazy(() => import("./pages/PowerApps"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const SupportD365 = lazy(() => import("./pages/SupportD365"));
const Terms = lazy(() => import("./pages/Terms"));
const TurnkeyPP = lazy(() => import("./pages/TurnkeyPP"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();
const RouteFallback = () => <div className="min-h-screen bg-background" />;
const withSuspense = (node: React.ReactNode) => (
  <Suspense fallback={<RouteFallback />}>{node}</Suspense>
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <CookieConsentProvider>
            <CookieConsentRouteTracker />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={withSuspense(<About />)} />
              <Route path="/about-d365" element={withSuspense(<AboutD365 />)} />
              <Route path="/automate" element={withSuspense(<Automate />)} />
              <Route path="/blog" element={withSuspense(<Blog />)} />
              <Route path="/blog/:slug" element={withSuspense(<BlogArticle />)} />
              <Route path="/blog/:year/:month/:slug" element={withSuspense(<BlogArticle />)} />
              <Route path="/blog/:category/:slug" element={withSuspense(<BlogArticle />)} />
              <Route path="/contact-d365" element={withSuspense(<ContactD365 />)} />
              <Route path="/crm" element={withSuspense(<Crm />)} />
              <Route path="/editorial-calendar" element={withSuspense(<EditorialCalendar />)} />
              <Route path="/integration-d365" element={withSuspense(<IntegrationD365 />)} />
              <Route path="/migration" element={withSuspense(<Migration />)} />
              <Route path="/powerapps" element={withSuspense(<PowerApps />)} />
              <Route path="/services" element={withSuspense(<Services />)} />
              <Route path="/support" element={withSuspense(<SupportD365 />)} />
              <Route path="/contact" element={withSuspense(<Contact />)} />
              <Route path="/privacy" element={withSuspense(<Privacy />)} />
              <Route path="/terms" element={withSuspense(<Terms />)} />
              <Route path="/turnkey-pp" element={withSuspense(<TurnkeyPP />)} />
              <Route path="*" element={withSuspense(<NotFound />)} />
            </Routes>
            <CookieConsentBanner />
          </CookieConsentProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
