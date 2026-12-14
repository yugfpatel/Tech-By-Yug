import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import CookiesPage from './pages/Cookies';
import DataProtection from './pages/DataProtection';
import { CookieProvider } from './contexts/CookieConsentContext';
import { ErrorBoundary } from './components/ErrorBoundary';

const NotFound = () => (
  <div className="min-h-[70vh] flex items-center justify-center px-6 pt-32 pb-20">
    <div className="max-w-md w-full text-center">
      <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">404</p>
      <h1 className="text-4xl font-bold tracking-tight text-text mb-4">Page Not Found</h1>
      <p className="text-muted mb-8">The page you are looking for does not exist or has been moved.</p>
      <Link
        to="/"
        className="inline-block px-6 py-3 bg-primary text-black text-sm font-semibold hover:bg-primary-hover transition-colors"
      >
        Back to Home
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <CookieProvider>
      <Router>
        <div className="min-h-screen bg-background flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Portfolio />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/about" element={<About />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/cookies" element={<CookiesPage />} />
                <Route path="/data-protection" element={<DataProtection />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </Router>
    </CookieProvider>
  );
}

export default App;
