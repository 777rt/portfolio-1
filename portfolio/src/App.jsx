import { lazy, Suspense } from 'react';
import { LazyMotion } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LazySection from './components/LazySection';

// Async loader for Framer Motion features to reduce TBT
const loadFeatures = () => import('./motion-features').then(res => res.default);

// Lazy load below-the-fold components to reduce initial JS bundle size
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LazyMotion features={loadFeatures} strict>
          <div className="bg-white dark:bg-slate-900 min-h-screen text-gray-900 dark:text-white selection:bg-blue-500/20 transition-colors duration-300">
            <Navbar />
            <main>
              <Hero />
              
              <LazySection id="about" minHeight="600px">
                <Suspense fallback={<div className="h-[600px] w-full" />}>
                  <About />
                </Suspense>
              </LazySection>
              
              <LazySection id="skills" minHeight="60vh">
                <Suspense fallback={<div className="h-[60vh] w-full" />}>
                  <Skills />
                </Suspense>
              </LazySection>
              
              <LazySection id="projects" minHeight="100vh">
                <Suspense fallback={<div className="h-screen w-full" />}>
                  <Projects />
                </Suspense>
              </LazySection>
              
              <LazySection id="contact" minHeight="50vh">
                <Suspense fallback={<div className="h-[50vh] w-full" />}>
                  <Contact />
                  <Footer />
                </Suspense>
              </LazySection>
            </main>
          </div>
        </LazyMotion>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
