import { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import Cursor from './components/Cursor';
import GrainOverlay from './components/GrainOverlay';
import Navbar from './components/Navbar';
import Loader from './components/Loader';
import Hero from './components/Hero';
import './App.css';

// Lazy load sections below the fold
const About = lazy(() => import('./components/About'));
const Work = lazy(() => import('./components/Work'));
const Skills = lazy(() => import('./components/Skills'));
const Journey = lazy(() => import('./components/Journey'));
const Content = lazy(() => import('./components/Content'));
const GitHubStats = lazy(() => import('./components/GitHubStats'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

// Loading fallback component
const SectionLoader = () => (
  <div style={{ 
    minHeight: '50vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center' 
  }}>
    <div style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-sm)',
      color: 'var(--color-warm-gray)',
      letterSpacing: 'var(--tracking-wider)'
    }}>
      LOADING...
    </div>
  </div>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Enable smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';

    // Prevent scroll during loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isLoading]);

  const handleLoaderComplete = () => {
    setShowContent(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 100);
  };

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && <Loader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* Global Components */}
      {showContent && (
        <>
          <Cursor />
          <GrainOverlay />
          <Navbar />

          {/* Main Content */}
          <main className="app" id="hero">
            {/* Hero - Always loaded */}
            <Hero />

            {/* Lazy loaded sections */}
            <Suspense fallback={<SectionLoader />}>
              <About />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <Work />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <Skills />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <Journey />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <Content />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <GitHubStats />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <Contact />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <Footer />
            </Suspense>
          </main>
        </>
      )}
    </>
  );
}

export default App;
