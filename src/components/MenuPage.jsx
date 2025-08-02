/**
 * MENU PAGE COMPONENT - BILINGUAL RESTAURANT MENU
 * 
 * This component displays the restaurant menu with:
 * - Bilingual support (English/Arabic)
 * - RTL/LTR layouts
 * - Category filtering
 * - Language switching
 * - Responsive design
 * 
 * BACKEND INTEGRATION POINTS:
 * - Replace 'categories' import with API call: GET /api/categories
 * - Replace 'products' import with API call: GET /api/products
 * - Add error handling for failed API calls
 */

import { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import './MenuPage.css';

const MenuPage = () => {
  // GET DATA FROM CONTEXT (preloaded during loading screen)
  const { 
    categories, 
    products, 
    isDataLoading, 
    dataError, 
    isDataReady,
    getProductsByCategory 
  } = useData();
  
  // CATEGORY FILTERING STATE
  const [selectedCategory, setSelectedCategory] = useState(null);
  
  // ANIMATION TRIGGER - Forces product cards to re-animate
  const [animationKey, setAnimationKey] = useState(0);
  
  // LANGUAGE STATE MANAGEMENT
  const [currentLanguage, setCurrentLanguage] = useState('arabic');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  /**
   * DATA IS PRELOADED - No need to fetch here!
   * Data is loaded during the loading screen and available via context
   */

  /**
   * LOAD SAVED LANGUAGE FROM LOCAL STORAGE
   * Maintains language preference across page refreshes
   */
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  /**
   * HANDLE CATEGORY SELECTION
   * - Toggles category filter (click same category = show all)
   * - Triggers product animation for visual feedback
   */
  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
    setAnimationKey(prev => prev + 1); // Force product re-animation
  };

  /**
   * HANDLE LANGUAGE SWITCHING
   * - Saves language to localStorage for persistence
   * - Updates UI language state
   * - Triggers subtle animation for visual feedback
   */
  const handleLanguageChange = (language) => {
    localStorage.setItem('selectedLanguage', language);
    setCurrentLanguage(language);
    setShowLanguageDropdown(false);
    setAnimationKey(prev => prev + 1); // Visual feedback on language change
    console.log(`current language is "${language}"`);
  };

  /**
   * DATA FILTERING FUNCTIONS
   * These handle the display logic for categories and products
   * Backend: Replace with API calls when implementing server integration
   */
  
  const getDisplayProducts = () => {
    if (selectedCategory) {
      return getProductsByCategory(selectedCategory); // Show filtered products
    }
    return products; // Show all products
  };

  const getDisplayCategories = () => {
    if (selectedCategory) {
      return categories.filter(cat => cat.id === selectedCategory); // Show only selected category
    }
    return categories; // Show all categories
  };

  // Get filtered data based on current selection
  const displayProducts = getDisplayProducts();
  const displayCategories = getDisplayCategories();

  // Group products by category for display
  const productsByCategory = displayCategories.map(category => ({
    category,
    products: displayProducts.filter(product => product.categoryId === category.id)
  }));

  // Data should be ready after loading screen - no secondary loading needed

  // Show error state (only if data failed to load during preload)
  if (dataError) {
    return (
      <div className="menu-page error-state">
        <div className="navbar">
          <img 
            src="/DoodlePNGlogo.png" 
            alt="Doodle Restaurant Logo" 
            className="navbar-logo"
          />
        </div>
        <div className="error-content">
          <div className="error-message">
            <h2 className={`error-title ${currentLanguage === 'arabic' ? 'font-arabic' : 'font-english'}`}>
              {currentLanguage === 'english' ? 'Unable to load menu' : 'تعذر تحميل القائمة'}
            </h2>
            <p className={`error-text ${currentLanguage === 'arabic' ? 'font-arabic' : 'font-english'}`}>
              {dataError}
            </p>
            <button 
              className="retry-button" 
              onClick={() => window.location.reload()}
            >
              {currentLanguage === 'english' ? 'Try Again' : 'حاول مرة أخرى'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="menu-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Navbar */}
      <motion.div 
        className="navbar"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        <img 
          src="/DoodlePNGlogo.png" 
          alt="Doodle Restaurant Logo" 
          className="navbar-logo"
        />
        
        {/* Language Selector */}
        <div className="language-selector">
          <button 
            className="language-btn" 
            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
          >
            {currentLanguage === 'english' ? 'EN' : 'AR'}
          </button>
          
          {showLanguageDropdown && (
            <div className="language-dropdown">
              <button onClick={() => handleLanguageChange('english')}>English</button>
              <button onClick={() => handleLanguageChange('arabic')}>Arabic</button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Category Filter Section */}
      <motion.div 
        className="category-section"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <div className="categories-header">
          <h2 className={`categories-title ${currentLanguage === 'arabic' ? 'font-arabic rtl' : 'font-english ltr'}`}>
            {currentLanguage === 'english' ? 'All Categories' : 'جميع الفئات'}
          </h2>
        </div>
        
        <div className={`categories-scroll-container ${currentLanguage === 'arabic' ? 'rtl' : 'ltr'}`}>
          <div className="categories-wrapper">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <div className="category-image">
                  <img src={category.image} alt={category.name} />
                  <div className="category-overlay"></div>
                </div>
                <div className={`category-name ${currentLanguage === 'arabic' ? 'font-arabic rtl' : 'font-english ltr'}`}>
                  {category.name[currentLanguage] || category.name.english}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Products Section */}
      <motion.div 
        className="products-section"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        {productsByCategory.map((categoryGroup) => (
          <div key={categoryGroup.category.id} className="category-group">
            <motion.h3 
              className={`category-group-title ${currentLanguage === 'arabic' ? 'font-arabic rtl' : 'font-english ltr'}`}
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {categoryGroup.category.name[currentLanguage] || categoryGroup.category.name.english}
            </motion.h3>
            
            <div className="products-grid">
              {categoryGroup.products.map((product, index) => (
                <motion.div
                  key={`${product.id}-${animationKey}`}
                  className="product-card"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="product-info">
                    <h4 className={`product-name ${currentLanguage === 'arabic' ? 'font-arabic rtl' : 'font-english ltr'}`}>{product.name[currentLanguage] || product.name.english}</h4>
                    {product.description && (
                      <p className={`product-description ${currentLanguage === 'arabic' ? 'font-arabic rtl' : 'font-english ltr'}`}>
                        {product.description[currentLanguage] || product.description.english}
                      </p>
                    )}
                    <p className={`product-price ${currentLanguage === 'arabic' ? 'rtl' : 'ltr'}`}>{product.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

    </motion.div>
  );
};

export default MenuPage;