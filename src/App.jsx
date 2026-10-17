import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FilterProvider } from "./context/FilterContext";
import { PCBuilderProvider } from "./context/PCBuilderContext";
import { ScrollProvider, ScrollRestoration } from "./context/ScrollContext";
import ErrorBoundary from "./components/ErrorBoundary";
import ErrorNotification from "./components/ErrorNotification";
import { useErrorHandler } from "./hooks/useErrorHandler";
import SkipToContent from "./components/SEO/SkipToContent";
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

// AppShell: ÚNICO layout PWA (Header + Footer globales, las páginas
// devuelven solo contenido). Home es eager (ruta inicial sin flash).
import Home from "./pages/Home";
import AppShell from "./layouts/AppShell";

// Lazy load del resto de páginas (no críticas en el primer paint)
const Catalog = lazy(() => import("./pages/Catalog"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const PCBuilder = lazy(() => import("./pages/PCBuilder"));
const PuntosRetiro = lazy(() => import("./pages/PuntosRetiro"));

// Loading component simple con logo real (rutas sin skeleton dedicado)
const PageLoader = () => <ModernLoader />;

// El fallback de Suspense se muestra incluso cuando el chunk carga en
// milisegundos (o ya está en caché) y produce un flash del skeleton.
// Se retrasa su aparición: solo pinta si la carga tarda más del delay.
const DelayedFallback = ({ fallback, delay = 250 }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!show) return null;
  return fallback;
};

// Suspense por ruta: cada chunk lazy muestra un skeleton con la forma
// de su contenido en lugar de un spinner genérico.
// "/" no usa Suspense: Home es eager y pinta sin flash inicial.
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
        {/* /pc-builder es un alias legacy: canónico /armatupc (SEO, sin duplicar) */}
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
      {/* ─── Global Animated Background (fijo, no scrollea) ─── */}
      <div className="animated-bg-container absolute inset-0 z-0 pointer-events-none">
        {/* Animated mesh blobs */}
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] opacity-40 rounded-full pointer-events-none blur-[60px] animate-drift motion-reduce:animate-none bg-[radial-gradient(circle,rgba(251,146,60,0.5)_0%,transparent_70%)]" />
        <div className="absolute -bottom-32 -right-32 w-[700px] h-[700px] opacity-35 rounded-full pointer-events-none blur-[60px] animate-drift-reverse motion-reduce:animate-none bg-[radial-gradient(circle,rgba(239,68,68,0.45)_0%,transparent_70%)]" />
        
        {/* Grid pattern overlay */}
<div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(251,146,60,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.6)_1px,transparent_1px)] bg-[length:60px_60px]" />
        
        {/* Diagonal accent lines */}
        <div className="absolute top-0 w-px h-full pointer-events-none bg-[linear-gradient(to_bottom,transparent,rgba(251,191,60,1),transparent)] right-0 opacity-20 hidden lg:block" />
        <div className="absolute top-0 w-px h-full pointer-events-none bg-[linear-gradient(to_bottom,transparent,rgba(251,191,60,1),transparent)] left-1/3 opacity-15 hidden lg:block" />
      </div>

      {/* ─── Scroll container de la app (único scroll) ─── */}
      <ScrollProvider>
        {/* Notificación de errores */}
        <ErrorNotification 
          error={currentError}
          onClose={clearErrors}
          onReload={handleReload}
        />
        
<main id="main-content" className="relative z-10 w-full animate-page-enter motion-reduce:animate-none">
          <AnimatedRoutes />
        </main>
      </ScrollProvider>

      {/* Botones flotantes globales - Nivel más alto para evitar problemas de z-index */}
      <FloatingChatButton />
      <ScrollButton />
    </div>
  );
}

function App() {
  // Detectar iOS y aplicar estilos específicos
  useIOSDetection();
  
  // Detectar performance del dispositivo y optimizar automáticamente
  usePerformanceOptimization();
  
  return (
    <ErrorBoundary>
      <FilterProvider>
        <PCBuilderProvider>
          <Router basename="/">
            <ScrollRestoration />
            <ScrollToTop />
            <SkipToContent />
            <AppContent />
          </Router>
        </PCBuilderProvider>
      </FilterProvider>
    </ErrorBoundary>
  );
}

export default App;
