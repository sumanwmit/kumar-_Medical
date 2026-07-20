import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import { useGlobalTracker } from './hooks/useGlobalTracker';

// Lazy loading all pages for optimal bundle splitting and performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));

function AppContent() {
  // Executing the required global tracker inside the Router context to prevent useLocation errors
  useGlobalTracker();

  return (
    <Layout>
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center min-h-[60vh] bg-slate-50 dark:bg-slate-950">
            <div className="w-11 h-11 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400 text-xs mt-4 font-mono">Connecting to Kumar Medical shelves...</p>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          {/* Catch-all fallback redirecting to home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
