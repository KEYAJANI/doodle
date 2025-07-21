/**
 * DOODLE RESTAURANT - BILINGUAL DATA STRUCTURE
 * 
 * This file contains the static data for categories and products.
 * When integrating with backend API, replace this with API calls.
 * 
 * IMPORTANT FOR BACKEND DEVELOPERS:
 * - All text fields must have both 'english' and 'arabic' properties
 * - Images should be high-quality URLs (recommend 400x300px minimum)
 * - IDs must be unique across categories and products
 * - categoryId in products must match existing category id
 */

/**
 * CATEGORIES DATA STRUCTURE
 * 
 * Each category must have:
 * - id: Unique numeric identifier
 * - name: Object with 'english' and 'arabic' properties
 * - image: High-quality image URL (recommended: 400x300px)
 * 
 * Example API endpoint: GET /api/categories
 */
export const categories = [
  {
    id: 1,
    name: {
      english: "Sea Food",
      arabic: "المأكولات البحرية"
    },
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    name: {
      english: "Poultry & Chicken",
      arabic: "الدواجن والدجاج"
    }, 
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 3,
    name: {
      english: "Grilled Meats",
      arabic: "اللحوم المشوية"
    },
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 4,
    name: {
      english: "Vegetarian Dishes",
      arabic: "الأطباق النباتية"
    },
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 5,
    name: {
      english: "Arabic Food",
      arabic: "المطبخ العربي"
    },
    image: "https://images.unsplash.com/photo-1603496987674-79600a000f55?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

/**
 * PRODUCTS DATA STRUCTURE
 * 
 * Each product must have:
 * - id: Unique numeric identifier
 * - name: Object with 'english' and 'arabic' properties
 * - price: String format "X,XXX IQD" (or your currency)
 * - categoryId: Must match an existing category id
 * - image: High-quality image URL (recommended: 400x300px)
 * 
 * Example API endpoint: GET /api/products
 * Optional: GET /api/categories/:categoryId/products
 */
export const products = [
  // Sea Food Items
  {
    id: 1,
    name: {
      english: "Grilled Salmon with Lemon Butter",
      arabic: "سلمون مشوي بزبدة الليمون"
    },
    price: "20,000 IQD",
    categoryId: 1,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: {
      english: "Pan-Seared Sea Bass",
      arabic: "سمك القاروص المقلي"
    },
    price: "22,000 IQD",
    categoryId: 1,
    image: "https://plus.unsplash.com/premium_photo-1708077028677-df5154bc19de?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    name: {
      english: "Grilled Prawns Platter",
      arabic: "طبق الروبيان المشوي"
    },
    price: "25,000 IQD",
    categoryId: 1,
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: {
      english: "Fish & Chips Classic",
      arabic: "سمك وبطاطس كلاسيكي"
    },
    price: "18,000 IQD",
    categoryId: 1,
    image: "https://plus.unsplash.com/premium_photo-1676517030798-237e9ef00d15?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },

  // Poultry & Chicken Items
  {
    id: 5,
    name: {
      english: "Grilled Chicken Breast",
      arabic: "صدر دجاج مشوي"
    },
    price: "15,000 IQD",
    categoryId: 2,
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    name: {
      english: "Chicken Shawarma Plate",
      arabic: "طبق شاورما الدجاج"
    },
    price: "12,000 IQD",
    categoryId: 2,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    name: {
      english: "Buffalo Chicken Wings",
      arabic: "أجنحة دجاج بافلو"
    },
    price: "16,000 IQD",
    categoryId: 2,
    image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 8,
    name: {
      english: "Chicken Tikka Masala",
      arabic: "دجاج تيكا ماسالا"
    },
    price: "17,000 IQD",
    categoryId: 2,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop"
  },

  // Grilled Meats Items
  {
    id: 9,
    name: {
      english: "Premium Beef Steak",
      arabic: "ستيك لحم البقر الممتاز"
    },
    price: "35,000 IQD",
    categoryId: 3,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop"
  },
  {
    id: 10,
    name: {
      english: "Lamb Chops Special",
      arabic: "قطع لحم الخروف الخاصة"
    },
    price: "30,000 IQD",
    categoryId: 3,
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop"
  },
  {
    id: 11,
    name: {
      english: "Mixed Grill Platter",
      arabic: "طبق المشاوي المختلطة"
    },
    price: "28,000 IQD",
    categoryId: 3,
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=300&fit=crop"
  },
  {
    id: 12,
    name: {
      english: "BBQ Ribs Rack",
      arabic: "ضلوع الشواء"
    },
    price: "32,000 IQD",
    categoryId: 3,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop"
  },

  // Vegetarian Dishes Items
  {
    id: 13,
    name: {
      english: "Mediterranean Quinoa Bowl",
      arabic: "وعاء الكينوا المتوسطي"
    },
    price: "14,000 IQD",
    categoryId: 4,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop"
  },
  {
    id: 14,
    name: {
      english: "Grilled Vegetable Platter",
      arabic: "طبق الخضار المشوية"
    },
    price: "13,000 IQD",
    categoryId: 4,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop"
  },
  {
    id: 15,
    name: {
      english: "Stuffed Bell Peppers",
      arabic: "فلفل أخضر محشو"
    },
    price: "15,000 IQD",
    categoryId: 4,
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=300&fit=crop"
  },
  {
    id: 16,
    name: {
      english: "Vegetarian Pasta Primavera",
      arabic: "باستا الخضار النباتية"
    },
    price: "16,000 IQD",
    categoryId: 4,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 17,
    name: {
      english: "Dolma",
      arabic: "دولما"
    },
    price: "8,000 IQD",
    categoryId: 5,
    image: "https://images.unsplash.com/photo-1636141186543-476c0defe0f0?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
];

/**
 * UTILITY FUNCTIONS FOR DATA ACCESS
 * 
 * These functions help filter and access data.
 * When integrating with backend, these can be replaced with API calls.
 */

/**
 * Get all products for a specific category
 * Backend equivalent: GET /api/categories/:categoryId/products
 */
export const getProductsByCategory = (categoryId) => {
  return products.filter(product => product.categoryId === categoryId);
};

/**
 * Get all products
 * Backend equivalent: GET /api/products
 */
export const getAllProducts = () => {
  return products;
};

/**
 * Get category information by ID
 * Backend equivalent: GET /api/categories/:categoryId
 */
export const getCategoryById = (categoryId) => {
  return categories.find(category => category.id === categoryId);
};