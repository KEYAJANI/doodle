import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import LandingPage from './components/LandingPage';
import MenuPage from './components/MenuPage';
import { preloadLandingPageAssets, preloadFonts, preloadLanguageData } from './utils/assetPreloader';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [preloadedLanguage, setPreloadedLanguage] = useState('english');

  useEffect(() => {
    // Parallel loading: Animation + Asset preloading
    const startLoading = async () => {
      const startTime = performance.now();
      console.log('Starting loading process...');

      // Pre-load language data immediately (synchronous)
      const language = preloadLanguageData();
      setPreloadedLanguage(language);

      // Start asset preloading immediately
      const assetPromise = Promise.all([
        preloadLandingPageAssets(),
        preloadFonts()
      ]);

      // Minimum animation time (2.76 seconds)
      const animationPromise = new Promise(resolve => 
        setTimeout(resolve, 2760)
      );

      try {
        // Wait for both animation AND assets (or timeout)
        const [assetResults] = await Promise.all([
          assetPromise,
          animationPromise
        ]);

        const endTime = performance.now();
        console.log(`Loading completed in ${(endTime - startTime).toFixed(2)}ms:`, assetResults);
        console.log('Preloaded language:', language);
        setAssetsLoaded(true);
        
        // Add small buffer to ensure smooth transition
        setTimeout(() => {
          console.log('Transitioning to LandingPage...');
          setIsLoading(false);
        }, 100);

      } catch (error) {
        console.warn('Loading error:', error);
        // Proceed anyway after animation finishes
        setTimeout(() => {
          setAssetsLoaded(false); // Mark as failed
          setIsLoading(false);
        }, 2760);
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
      <Router>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/menu" element={<MenuPage />} />
          </Routes>
        </AnimatePresence>
      </Router>
    </div>
  );
}

export default App;