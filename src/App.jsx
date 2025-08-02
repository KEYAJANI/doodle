import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import LandingPage from './components/LandingPage';
import MenuPage from './components/MenuPage';
import { DataProvider } from './context/DataContext';
import { preloadLandingPageAssets, preloadFonts, preloadLanguageData } from './utils/assetPreloader';
import { preloadMenuDataWithTimeout } from './services/api';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const startLoading = async () => {
      console.log('Starting loading process...');

      // Pre-load language data immediately
      preloadLanguageData();

      // Start all loading operations
      const promises = [
        preloadLandingPageAssets(),
        preloadFonts(),
        preloadMenuDataWithTimeout(3000),
        // Minimum loading time
        new Promise(resolve => setTimeout(resolve, 2760))
      ];

      try {
        await Promise.all(promises);
        console.log('Loading completed successfully');
        setIsLoading(false);
      } catch (error) {
        console.warn('Loading error:', error);
        // Exit loading screen even if some operations failed
        setIsLoading(false);
      }
    };

    startLoading();
  }, []);

  if (isLoading) {
    return (
      <div className="app-container">
        <LoadingScreen />
      </div>
    );
  }

  return (
    <div className="app-container">
      <DataProvider>
        <Router>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/menu" element={<MenuPage />} />
            </Routes>
          </AnimatePresence>
        </Router>
      </DataProvider>
    </div>
  );
}

export default App;