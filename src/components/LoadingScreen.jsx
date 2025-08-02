// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ showDataStatus = false, dataStatus = null }) => {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch('/animationData.json')
      .then(response => response.json())
      .then(data => setAnimationData(data))
      .catch(error => console.error('Error loading animation:', error));
  }, []);

  return (
    <motion.div 
      className="loading-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="loading-content">
        <motion.div
          className="animation-container"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 1,
            type: "spring",
            stiffness: 100,
            damping: 15
          }}
        >
          {animationData ? (
            <Lottie 
              animationData={animationData}
              loop={false}
              autoplay={true}
              className="lottie-animation"
            />
          ) : (
            <img 
              src="/DoodlePNGlogo.png" 
              alt="Doodle Restaurant Logo" 
              className="fallback-logo"
            />
          )}
        </motion.div>
        
        {/* Optional data loading status */}
        {showDataStatus && dataStatus && (
          <motion.div 
            className="data-status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <div className="status-indicator">
              {dataStatus.loading && (
                <div className="status-item loading">
                  <div className="status-spinner"></div>
                  <span>Loading menu data...</span>
                </div>
              )}
              {dataStatus.assetsLoading && (
                <div className="status-item loading">
                  <div className="status-spinner"></div>
                  <span>Loading assets...</span>
                </div>
              )}
              {dataStatus.completed && (
                <div className="status-item completed">
                  <span>✓ Ready</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default LoadingScreen;