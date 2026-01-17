import React, { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HeroSection from './components/Sections/HeroSection';
import FeaturesSection from './components/Sections/FeaturesSection';
import DesignSystemDemo from './pages/DesignSystemDemo';
import './styles/main.scss';

function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' or 'demo'

  const toggleView = () => {
    setCurrentView(prev => prev === 'landing' ? 'demo' : 'landing');
  };

  return (
    <div>
      {/* View Switcher (For Development/Demo purposes) */}
      <div style={{ position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 9999 }}>
        <button
          onClick={toggleView}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: 'var(--color-neutral-900)',
            color: 'white',
            border: 'none',
            borderRadius: '999px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          }}
        >
          Switch to {currentView === 'landing' ? 'Design System Specs' : 'Landing Page'}
        </button>
      </div>

      {currentView === 'landing' ? (
        <>
          <Navbar />
          <HeroSection />
          <FeaturesSection />
          <div style={{ padding: '4rem 0' }}></div>
          <Footer />
        </>
      ) : (
        <DesignSystemDemo />
      )}
    </div>
  );
}

export default App;
