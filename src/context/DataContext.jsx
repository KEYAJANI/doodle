/**
 * DATA CONTEXT - Global State Management for Menu Data
 * 
 * Provides centralized data management for categories and products
 * fetched from the Django backend during the loading screen phase.
 * This eliminates multiple loading states throughout the app.
 */

import { createContext, useContext, useState, useEffect } from 'react';
import { preloadMenuDataWithTimeout } from '../services/api';

// Create the Data Context
const DataContext = createContext();

// Custom hook to use the Data Context
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

/**
 * DataProvider Component
 * Wraps the app and provides data state management
 */
export const DataProvider = ({ children }) => {
  // Data state
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  
  // Loading states
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [dataError, setDataError] = useState(null);
  const [dataLoadTime, setDataLoadTime] = useState(null);

  // Data availability flags
  const [categoriesLoaded, setCategoriesLoaded] = useState(false);
  const [productsLoaded, setProductsLoaded] = useState(false);

  // Load data when DataProvider mounts
  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('DataProvider: Loading menu data...');
        const result = await preloadMenuDataWithTimeout(3000);
        
        if (result.success) {
          console.log('DataProvider: Data loaded successfully');
          updateAllData({
            categories: result.categories,
            products: result.products
          });
          setDataLoadTime(result.loadTime);
          setIsDataLoading(false);
          setDataError(null);
        } else {
          console.error('DataProvider: Failed to load data:', result.error);
          setDataError(result.error);
          setIsDataLoading(false);
        }
      } catch (error) {
        console.error('DataProvider: Loading error:', error);
        setDataError(error.message);
        setIsDataLoading(false);
      }
    };

    loadData();
  }, []);

  /**
   * Set categories data
   * @param {Array} categoriesData - Array of category objects
   */
  const updateCategories = (categoriesData) => {
    setCategories(categoriesData || []);
    setCategoriesLoaded(true);
  };

  /**
   * Set products data
   * @param {Array} productsData - Array of product objects
   */
  const updateProducts = (productsData) => {
    setProducts(productsData || []);
    setProductsLoaded(true);
  };

  /**
   * Set both categories and products data
   * @param {Object} data - Object with categories and products arrays
   */
  const updateAllData = (data) => {
    if (data.categories) updateCategories(data.categories);
    if (data.products) updateProducts(data.products);
  };

  /**
   * Set loading state
   * @param {boolean} loading - Loading status
   */
  const setDataLoading = (loading) => {
    setIsDataLoading(loading);
  };

  /**
   * Set error state
   * @param {string|null} error - Error message or null
   */
  const setError = (error) => {
    setDataError(error);
  };

  /**
   * Set data load completion time
   * @param {number} loadTime - Time taken to load data in ms
   */
  const setLoadTime = (loadTime) => {
    setDataLoadTime(loadTime);
  };

  /**
   * Reset all data and states (useful for retrying)
   */
  const resetData = () => {
    setCategories([]);
    setProducts([]);
    setCategoriesLoaded(false);
    setProductsLoaded(false);
    setIsDataLoading(true);
    setDataError(null);
    setDataLoadTime(null);
  };

  /**
   * Utility functions for data filtering (same as original data.js)
   */
  const getProductsByCategory = (categoryId) => {
    return products.filter(product => product.categoryId === categoryId);
  };

  const getCategoryById = (categoryId) => {
    return categories.find(category => category.id === categoryId);
  };

  // Computed values
  const isDataReady = categoriesLoaded && productsLoaded && !isDataLoading;
  const hasData = categories.length > 0 || products.length > 0;

  // Context value
  const contextValue = {
    // Data
    categories,
    products,
    
    // States
    isDataLoading,
    dataError,
    dataLoadTime,
    categoriesLoaded,
    productsLoaded,
    isDataReady,
    hasData,
    
    // Actions
    updateCategories,
    updateProducts,
    updateAllData,
    setDataLoading,
    setError,
    setLoadTime,
    resetData,
    
    // Utilities
    getProductsByCategory,
    getCategoryById
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};

// PropTypes would be here for type checking in larger projects

export default DataContext;