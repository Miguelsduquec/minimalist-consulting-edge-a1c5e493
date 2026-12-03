import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import CookieConsentBanner from "./components/CookieConsentBanner";
import CookieConsentRouteTracker from "./components/CookieConsentRouteTracker";
import { CookieConsentProvider } from "./components/CookieConsentProvider";
import LanguageRedirect from "./i18n/LanguageRedirect";
import { PT_PREFIX } from "./i18n";
const AboutD365 = lazy(() => import("./pages/AboutD365"));
const Automate = lazy(() => import("./pages/Automate"));
const CopilotStudio = lazy(() => import("./pages/CopilotStudio"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const ContactD365 = lazy(() => import("./pages/ContactD365"));
const Crm = lazy(() => import("./pages/Crm"));
const EditorialCalendar = lazy(() => import("./pages/EditorialCalendar"));
const IntegrationD365 = lazy(() => import("./pages/IntegrationD365"));
const Migration = lazy(() => import("./pages/Migration"));
const PowerApps = lazy(() => import("./pages/PowerApps"));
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

// Pages available in English (/path) and Portuguese (/pt/path).
const localizedRoutes: { path: string; element: React.ReactNode; ptElement?: React.ReactNode }[] = [
  { path: '/', element: <Index /> },
  // Legacy pages: send visitors to the matching homepage section.
  { path: '/about', element: <Navigate to="/#about" replace />, ptElement: <Navigate to="/pt#about" replace /> },
  { path: '/about-d365', element: withSuspense(<AboutD365 />) },
  { path: '/automate', element: withSuspense(<Automate />) },
  { path: '/copilot-studio', element: withSuspense(<CopilotStudio />) },
  { path: '/contact-d365', element: withSuspense(<ContactD365 />) },
  { path: '/crm', element: withSuspense(<Crm />) },
  { path: '/integration-d365', element: withSuspense(<IntegrationD365 />) },
  { path: '/migration', element: withSuspense(<Migration />) },
  { path: '/powerapps', element: withSuspense(<PowerApps />) },
  { path: '/services', element: <Navigate to="/#services" replace />, ptElement: <Navigate to="/pt#services" replace /> },
  { path: '/support', element: withSuspense(<SupportD365 />) },
  { path: '/contact', element: withSuspense(<Contact />) },
  { path: '/privacy', element: withSuspense(<Privacy />) },
  { path: '/terms', element: withSuspense(<Terms />) },
  { path: '/turnkey-pp', element: withSuspense(<TurnkeyPP />) },
];

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <CookieConsentProvider>
            <CookieConsentRouteTracker />
            <LanguageRedirect />
            <Routes>
              {localizedRoutes.flatMap(({ path, element, ptElement }) => [
                <Route key={path} path={path} element={element} />,
                <Route
                  key={`pt${path}`}
                  path={path === '/' ? PT_PREFIX : `${PT_PREFIX}${path}`}
                  element={ptElement ?? element}
                />,
              ])}
              <Route path="/blog" element={withSuspense(<Blog />)} />
              <Route path="/blog/:slug" element={withSuspense(<BlogArticle />)} />
              <Route path="/blog/:year/:month/:slug" element={withSuspense(<BlogArticle />)} />
              <Route path="/blog/:category/:slug" element={withSuspense(<BlogArticle />)} />
              <Route path="/editorial-calendar" element={withSuspense(<EditorialCalendar />)} />
              <Route path={`${PT_PREFIX}/*`} element={withSuspense(<NotFound />)} />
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
