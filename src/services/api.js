/**
 * API Service for Doodle Restaurant Menu
 * 
 * This module handles all API communications with the Django backend.
 * It provides functions to fetch categories and products with proper error handling.
 */

// Dynamic API URL - automatically detects localhost vs network access
export function getApiBaseUrl() {
  const currentHost = window.location.hostname;

  if (currentHost === 'localhost' || currentHost === '127.0.0.1') {
    return 'http://localhost:8000';
  }

  const parts = currentHost.split('.');
  const baseDomain = parts.slice(-2).join('.');
  return `https://doodleadmin.${baseDomain}`;
}

const API_BASE_URL = getApiBaseUrl();

/**
 * Generic fetch function with error handling
 * @param {string} endpoint - API endpoint to fetch from
 * @returns {Promise<Object>} - JSON response from API
 * @throws {Error} - When fetch fails or returns non-2xx status
 */
const apiRequest = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
};

/**
 * Transform Django media URL to full URL
 * @param {string} mediaPath - Django media path (e.g., "/media/categories/image.jpg")
 * @returns {string} - Full URL to the media file
 */
const getFullMediaUrl = (mediaPath) => {
  if (!mediaPath) return '';
  if (mediaPath.startsWith('http')) return mediaPath; // Already a full URL
  return `${API_BASE_URL}${mediaPath}`;
};

/**
 * Transform API category data to match frontend format
 * @param {Object} category - Category data from API
 * @returns {Object} - Transformed category data
 */
const transformCategory = (category) => ({
  id: category.id,
  name: category.name, // Already has english/arabic structure from serializer
  image: getFullMediaUrl(category.image)
});

/**
 * Transform API product data to match frontend format
 * @param {Object} product - Product data from API
 * @returns {Object} - Transformed product data
 */
const transformProduct = (product) => ({
  id: product.id,
  name: product.name, // Already has english/arabic structure from serializer
  description: product.description, // Include description from API
  price: product.price,
  categoryId: product.categoryId,
  image: getFullMediaUrl(product.image)
});

/**
 * Fetch all categories from the API
 * @returns {Promise<Array>} - Array of category objects
 */
export const fetchCategories = async () => {
  try {
    const data = await apiRequest('/api/categories/');
    return data.map(transformCategory);
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    throw new Error('Failed to load categories. Please try again later.');
  }
};

/**
 * Fetch all products from the API
 * @returns {Promise<Array>} - Array of product objects
 */
export const fetchProducts = async () => {
  try {
    const data = await apiRequest('/api/products/');
    return data.map(transformProduct);
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw new Error('Failed to load products. Please try again later.');
  }
};

/**
 * Fetch products for a specific category
 * @param {number} categoryId - ID of the category
 * @returns {Promise<Array>} - Array of product objects for the category
 */
export const fetchProductsByCategory = async (categoryId) => {
  try {
    const data = await apiRequest(`/api/categories/${categoryId}/products/`);
    return data.map(transformProduct);
  } catch (error) {
    console.error(`Failed to fetch products for category ${categoryId}:`, error);
    throw new Error('Failed to load category products. Please try again later.');
  }
};

/**
 * Utility functions matching the original data.js exports
 * These maintain compatibility with existing frontend code
 */

/**
 * Filter products by category ID (works with fetched data)
 * @param {Array} products - Array of product objects
 * @param {number} categoryId - Category ID to filter by
 * @returns {Array} - Filtered products
 */
export const getProductsByCategory = (products, categoryId) => {
  return products.filter(product => product.categoryId === categoryId);
};

/**
 * Get category by ID (works with fetched data)
 * @param {Array} categories - Array of category objects
 * @param {number} categoryId - Category ID to find
 * @returns {Object|undefined} - Found category or undefined
 */
export const getCategoryById = (categories, categoryId) => {
  return categories.find(category => category.id === categoryId);
};

/**
 * Preload menu data during loading screen
 * Fetches both categories and products in parallel for optimal performance
 * @returns {Promise<Object>} - Object with categories, products, and metadata
 */
export const preloadMenuData = async () => {
  const startTime = performance.now();
  
  try {
    console.log('Starting menu data preload...');
    console.log('API Base URL:', API_BASE_URL);
    console.log('Current hostname:', window.location.hostname);
    
    // Fetch both categories and products in parallel
    const [categoriesData, productsData] = await Promise.all([
      fetchCategories(),
      fetchProducts()
    ]);
    
    const endTime = performance.now();
    const loadTime = endTime - startTime;
    
    console.log(`Menu data preloaded successfully in ${loadTime.toFixed(2)}ms`);
    console.log(`Loaded ${categoriesData.length} categories and ${productsData.length} products`);
    
    return {
      success: true,
      categories: categoriesData,
      products: productsData,
      loadTime,
      timestamp: new Date().toISOString()
    };
    
  } catch (error) {
    const endTime = performance.now();
    const loadTime = endTime - startTime;
    
    console.error('Menu data preload failed:', error);
    console.error('API Base URL was:', API_BASE_URL);
    console.error('Current hostname:', window.location.hostname);
    
    return {
      success: false,
      categories: [],
      products: [],
      error: error.message,
      loadTime,
      timestamp: new Date().toISOString()
    };
  }
};

/**
 * Preload menu data with timeout and fallback
 * Ensures the loading screen doesn't hang indefinitely
 * @param {number} timeoutMs - Timeout in milliseconds (default: 5000)
 * @returns {Promise<Object>} - Data or timeout result
 */
export const preloadMenuDataWithTimeout = async (timeoutMs = 5000) => {
  try {
    const result = await Promise.race([
      preloadMenuData(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Data preload timeout')), timeoutMs)
      )
    ]);
    
    return result;
    
  } catch (error) {
    console.warn('Menu data preload timed out or failed:', error);
    
    return {
      success: false,
      categories: [],
      products: [],
      error: error.message,
      timeout: true,
      loadTime: timeoutMs,
      timestamp: new Date().toISOString()
    };
  }
};

// Export API configuration for external use
export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  ENDPOINTS: {
    CATEGORIES: '/api/categories/',
    PRODUCTS: '/api/products/',
    CATEGORY_PRODUCTS: (id) => `/api/categories/${id}/products/`
  }
};