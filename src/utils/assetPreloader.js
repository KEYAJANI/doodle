/**
 * ASSET PRELOADER UTILITY
 * 
 * Preloads critical assets (images, fonts) during LoadingScreen
 * to ensure smooth transition to LandingPage with no loading delays
 */

/**
 * Preloads an image and returns a Promise
 * @param {string} src - Image source URL
 * @returns {Promise} - Resolves when image loads, rejects on error
 */
const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => reject(`Failed to load image: ${src}`);
    img.src = src;
  });
};

/**
 * Preloads multiple images with progress tracking
 * @param {Array} imageSources - Array of image URLs
 * @returns {Promise} - Resolves when all images load (or timeout)
 */
const preloadImages = async (imageSources) => {
  const imagePromises = imageSources.map(src => 
    preloadImage(src).catch(error => {
      console.warn('Image preload failed:', error);
      return null; // Don't fail entire batch for one image
    })
  );

  try {
    const results = await Promise.allSettled(imagePromises);
    const successful = results.filter(result => result.status === 'fulfilled').length;
    console.log(`Preloaded ${successful}/${imageSources.length} images`);
    return results;
  } catch (error) {
    console.warn('Image preloading error:', error);
    return [];
  }
};

/**
 * Pre-initializes localStorage data to avoid delays in LandingPage
 * @returns {string} - Returns the stored language preference
 */
export const preloadLanguageData = () => {
  try {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    return savedLanguage || 'english';
  } catch (error) {
    console.warn('Failed to read language preference:', error);
    return 'english';
  }
};

/**
 * Preloads critical LandingPage assets
 * @returns {Promise} - Resolves when critical assets are loaded
 */
export const preloadLandingPageAssets = async () => {
  // Critical assets for LandingPage
  const criticalImages = [
    '/DoodlePNGlogo.png',           // Main logo
    '/backgroundVersion3.png',       // LandingPage background
    '/facebookICON.png',            // Social icons
    '/instagramICON.png'
  ];

  console.log('Starting asset preloading...');
  const startTime = Date.now();

  try {
    // Preload images with timeout
    const imageResults = await Promise.race([
      preloadImages(criticalImages),
      new Promise(resolve => setTimeout(() => {
        console.log('Asset preloading timeout - continuing anyway');
        resolve([]);
      }, 2000)) // 2 second timeout
    ]);

    const loadTime = Date.now() - startTime;
    console.log(`Asset preloading completed in ${loadTime}ms`);

    return {
      success: true,
      loadTime,
      results: imageResults
    };

  } catch (error) {
    console.warn('Asset preloading failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Preloads fonts for bilingual support
 * @returns {Promise} - Resolves when fonts are ready
 */
export const preloadFonts = async () => {
  try {
    // Check if fonts are already loaded
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
      console.log('Fonts preloaded successfully');
    }
    return { success: true };
  } catch (error) {
    console.warn('Font preloading failed:', error);
    return { success: false, error: error.message };
  }
};

export default preloadLandingPageAssets;