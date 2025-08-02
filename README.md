# Doodle Frontend - React Menu Application

Modern React frontend for the Doodle QR Menu System, built with Vite for optimal performance and developer experience.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Backend server running on `http://127.0.0.1:8000`

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── LandingPage.jsx # Main landing page with QR menu
│   ├── LoadingScreen.jsx # Animated loading screen
│   └── MenuPage.jsx    # Menu display component
├── context/            # React context providers
│   └── DataContext.jsx # Global state management
├── data/               # Static data and configurations
│   └── data.js        # Menu data structure
├── services/          # API integration
│   └── api.js         # Backend API calls
├── utils/             # Utility functions
│   └── assetPreloader.js # Image preloading utility
├── assets/            # Static assets
├── App.jsx            # Main app component
├── App.css            # Global styles
├── index.css          # Base CSS
└── main.jsx           # App entry point
```

## 🛠 Technologies Used

- **React 19.1.0**: Core framework
- **Vite 4.5.3**: Build tool and dev server
- **Framer Motion 12.23.6**: Smooth animations
- **Lottie React 2.4.1**: Loading animations
- **React Router DOM 6.23.1**: Client-side routing
- **Lucide React 0.525.0**: Modern icons

## ⚙️ Configuration

### API Integration
The frontend connects to the Django backend via:
- **Base URL**: `http://127.0.0.1:8000`
- **Categories**: `/api/categories/`
- **Products**: `/api/products/`

### Environment Setup
No additional environment variables needed for development. The API endpoints are configured in `src/services/api.js`.

## 🎨 Key Features

### Components

**LandingPage**
- Hero section with restaurant branding
- Animated transitions
- QR code display area
- Navigation to menu

**LoadingScreen**
- Lottie animations for smooth loading experience
- Asset preloading for optimal performance
- Progress indicators

**MenuPage**
- Dynamic menu rendering from backend API
- Category-based organization
- Responsive image display
- Smooth scrolling and transitions

### State Management
- **DataContext**: Centralized state for menu data
- **Asset Preloader**: Optimizes image loading
- **API Service**: Handles all backend communication

## 🚀 Development

### Development Server
```bash
npm run dev
```
- Hot Module Replacement (HMR)
- Fast refresh for React components
- Automatic browser reload
- Accessible at `http://localhost:5173`

### Building for Production
```bash
npm run build
```
- Optimized bundle with tree shaking
- Asset compression and minification
- Output in `dist/` directory

### Linting
```bash
npm run lint
```
- ESLint configuration with React rules
- Automatic code style checking
- React hooks validation

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Mobile phones**: Touch-friendly interface
- **Tablets**: Medium screen layouts
- **Desktops**: Full-width experience
- **QR code scanners**: Optimized menu display

## 🔧 Customization

### Styling
- Global styles in `App.css` and `index.css`
- Component-specific CSS files
- CSS variables for consistent theming

### Animations
- Framer Motion for page transitions
- Lottie animations for loading states
- Custom hover effects and interactions

### API Integration
Update `src/services/api.js` to modify:
- Backend URL endpoints
- Request/response handling
- Error management

## 📊 Performance Optimizations

- **Vite**: Fast build tool with ES modules
- **Code Splitting**: Automatic route-based splitting
- **Asset Preloading**: Images loaded before display
- **Lazy Loading**: Components loaded on demand
- **Tree Shaking**: Unused code elimination

## 🤝 Backend Integration

This frontend expects the Django backend to provide:

**Categories API** (`/api/categories/`)
```json
[
  {
    "id": 1,
    "name": "Appetizers",
    "image": "/media/categories/image.jpg"
  }
]
```

**Products API** (`/api/products/`)
```json
[
  {
    "id": 1,
    "name": "Product Name",
    "description": "Product description",
    "price": "15.99",
    "image": "/media/products/image.jpg",
    "category": 1
  }
]
```

## 🛠 Troubleshooting

**Common Issues:**

1. **API Connection Failed**
   - Ensure backend server is running on port 8000
   - Check CORS settings in Django
   - Verify API endpoints are accessible

2. **Images Not Loading**
   - Check media file paths in backend
   - Ensure proper CORS for media files
   - Verify image uploads in Django admin

3. **Build Errors**
   - Clear node_modules and reinstall
   - Update to latest compatible Node.js version
   - Check for conflicting dependencies

---

*Ready for seamless menu experiences! 🍽️*
