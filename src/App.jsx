import { Suspense, useEffect, useState } from 'react';
import { lazyWithRetry } from './utils/lazyWithRetry';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FilterProvider } from "./context/FilterContext";
import { PCBuilderProvider } from "./context/PCBuilderContext";
import { ScrollProvider, ScrollRestoration } from "./context/ScrollContext";
import ErrorBoundary from "./components/ErrorBoundary";
import ErrorNotification from "./components/ErrorNotification";
import { useErrorHandler } from "./hooks/useErrorHandler";
import SkipToContent from "./components/SEO/SkipToContent";
import RouteAnalytics from "./components/SEO/RouteAnalytics";
import ModernLoader from "./components/ui/ModernLoader";
import {
  CatalogSkeleton,
  ProductDetailSkeleton,
} from "./components/ui/Skeleton";
import ScrollToTop from "./components/ui/ScrollToTop";
import FloatingChatButton from "./components/ui/FloatingChatButton";
import ScrollButton from "./components/ui/ScrollButton";
import useIOSDetection from "./hooks/useIOSDetection";
import { usePerformanceOptimization } from "./hooks/usePerformanceOptimization";

import Home from "./pages/Home";
import AppShell from "./layouts/AppShell";

const Catalog = lazyWithRetry(() => import("./pages/Catalog"));
const ProductDetailPage = lazyWithRetry(() => import("./pages/ProductDetailPage"));
const PCBuilder = lazyWithRetry(() => import("./pages/PCBuilder"));
const PuntosRetiro = lazyWithRetry(() => import("./pages/PuntosRetiro"));

const PageLoader = () => <ModernLoader />;

const DelayedFallback = ({ fallback, delay = 250 }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!show) return null;
  return fallback;
};

function AnimatedRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/categoria/:categorySlug" element={<Suspense fallback={<DelayedFallback fallback={<CatalogSkeleton />} />}><Catalog /></Suspense>} />
        <Route path="/buscar" element={<Suspense fallback={<DelayedFallback fallback={<CatalogSkeleton />} />}><Catalog /></Suspense>} />
        <Route path="/categoria/:categorySlug/:productSku" element={<Suspense fallback={<DelayedFallback fallback={<ProductDetailSkeleton />} />}><ProductDetailPage /></Suspense>} />
        <Route path="/producto/:id" element={<Suspense fallback={<DelayedFallback fallback={<ProductDetailSkeleton />} />}><ProductDetailPage /></Suspense>} />
        <Route path="/armatupc" element={<Suspense fallback={<DelayedFallback fallback={<PageLoader />} />}><PCBuilder /></Suspense>} />
        <Route path="/pc-builder" element={<Navigate to="/armatupc" replace />} />
        <Route path="/puntos-de-retiro" element={<Suspense fallback={<DelayedFallback fallback={<PageLoader />} />}><PuntosRetiro /></Suspense>} />
      </Route>
    </Routes>
  );
}

function AppContent() {
  const { networkError, resourceError, clearErrors } = useErrorHandler();
  
  const handleReload = () => {
    window.location.reload();
  };

  const currentError = networkError || resourceError;

  return (
<div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-gradient-to-b from-[#E5E7EB] to-[#C7CCD1] antialiased">
      <div className="animated-bg-container absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] opacity-40 rounded-full pointer-events-none blur-[60px] animate-drift motion-reduce:animate-none bg-[radial-gradient(circle,rgba(251,146,60,0.5)_0%,transparent_70%)]" />
        <div className="absolute -bottom-32 -right-32 w-[700px] h-[700px] opacity-35 rounded-full pointer-events-none blur-[60px] animate-drift-reverse motion-reduce:animate-none bg-[radial-gradient(circle,rgba(239,68,68,0.45)_0%,transparent_70%)]" />
        
<div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(251,146,60,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.6)_1px,transparent_1px)] bg-[length:60px_60px]" />
        
        <div className="absolute top-0 w-px h-full pointer-events-none bg-[linear-gradient(to_bottom,transparent,rgba(251,191,60,1),transparent)] right-0 opacity-20 hidden lg:block" />
        <div className="absolute top-0 w-px h-full pointer-events-none bg-[linear-gradient(to_bottom,transparent,rgba(251,191,60,1),transparent)] left-1/3 opacity-15 hidden lg:block" />
      </div>

      <ScrollProvider>
        <ErrorNotification 
          error={currentError}
          onClose={clearErrors}
          onReload={handleReload}
        />
        
<main id="main-content" className="relative z-10 w-full animate-page-enter motion-reduce:animate-none">
          <AnimatedRoutes />
        </main>
      </ScrollProvider>

      <FloatingChatButton />
      <ScrollButton />
    </div>
  );
}

function App() {
  useIOSDetection();
  
  usePerformanceOptimization();
  
  return (
    <ErrorBoundary>
      <FilterProvider>
        <PCBuilderProvider>
          <Router basename="/">
            <ScrollRestoration />
            <ScrollToTop />
            <RouteAnalytics />
            <SkipToContent />
            <AppContent />
          </Router>
        </PCBuilderProvider>
      </FilterProvider>
    </ErrorBoundary>
  );
}

export default App;
