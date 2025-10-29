# 🍕 FoodDelivery - Advanced Food Delivery App

A beautiful, feature-rich food delivery app built with React Native, Expo, and NativeWind. This app showcases modern mobile app development with stunning animations, smooth user interactions, and a polished design.

## ✨ Features

### 🏠 **Home Screen**
- Beautiful hero section with promotional banners
- Category browsing with animated icons
- Featured restaurants with ratings and delivery info
- Smooth scroll animations and micro-interactions

### 🔍 **Search & Discovery**
- Advanced search functionality with real-time filtering
- Restaurant cards with detailed information
- Category-based filtering with smooth transitions
- Animated search bar with focus states

### 🍽️ **Restaurant Details**
- Immersive restaurant pages with parallax images
- Menu categories with horizontal scrolling
- Food items with detailed descriptions and ratings
- Add-to-cart animations with quantity controls
- Animated floating cart button

### 🛒 **Shopping Cart**
- Interactive cart with item management
- Quantity controls with smooth animations
- Promo code application
- Order summary with detailed breakdown
- Empty state with call-to-action

### 💳 **Checkout Process**
- Multiple delivery address selection
- Payment method options (Credit Card, PayPal, Apple Pay, Google Pay)
- Delivery instructions input
- Order summary with tax calculations
- Animated processing states

### 📦 **Order Tracking**
- Real-time order status updates
- Progress indicators with smooth animations
- Driver information and contact options
- Order timeline with completion states
- Estimated delivery time updates

### 👤 **User Profile**
- User statistics and activity overview
- Settings with toggle animations
- Order history management
- Profile customization options

### 🎨 **Advanced Animations**
- Smooth page transitions with React Native Reanimated
- Micro-interactions for better user experience
- Loading states with custom spinners
- Pull-to-refresh functionality
- Floating action buttons with badges
- Toast notifications with different types
- Gesture-based interactions

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Animations**: React Native Reanimated 3
- **Icons**: Expo Vector Icons
- **State Management**: React Hooks
- **TypeScript**: Full TypeScript support

## 📱 Screens

1. **Splash Screen** - Animated app intro
2. **Home** - Main dashboard with categories and featured restaurants
3. **Search** - Restaurant discovery and filtering
4. **Restaurant Detail** - Menu browsing and item selection
5. **Cart** - Order management and checkout preparation
6. **Checkout** - Payment and delivery options
7. **Order Tracking** - Real-time order status
8. **Orders** - Active and past orders management
9. **Profile** - User settings and preferences

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## 📁 Project Structure

```
shop/
├── app/                          # Main app screens (file-based routing)
│   ├── (tabs)/                   # Tab navigation screens
│   │   ├── home.tsx             # Home screen
│   │   ├── search.tsx           # Search screen
│   │   ├── orders.tsx           # Orders screen
│   │   └── profile.tsx          # Profile screen
│   ├── restaurant/              # Restaurant detail screens
│   ├── order-tracking/          # Order tracking screens
│   ├── cart.tsx                 # Shopping cart
│   ├── checkout.tsx             # Checkout process
│   ├── _layout.tsx              # Root layout
│   └── index.tsx                # Splash screen
├── components/                   # Reusable components
│   └── ui/                      # UI components
│       ├── FoodItemCard.tsx     # Food item display
│       ├── RestaurantCard.tsx   # Restaurant display
│       ├── LoadingSpinner.tsx   # Loading animations
│       ├── FloatingActionButton.tsx
│       ├── AnimatedSearchBar.tsx
│       ├── PullToRefresh.tsx
│       └── Toast.tsx            # Notification system
├── assets/                      # Static assets
├── tailwind.config.js           # Tailwind configuration
├── babel.config.js              # Babel configuration
└── package.json                 # Dependencies
```

## 🎨 Design System

### Colors
- **Primary**: Orange (#f97316) - Main brand color
- **Secondary**: Blue (#0ea5e9) - Accent color
- **Success**: Green (#10b981) - Success states
- **Warning**: Amber (#f59e0b) - Warning states
- **Error**: Red (#ef4444) - Error states
- **Gray Scale**: Comprehensive gray palette for text and backgrounds

### Typography
- **System Fonts**: Native system fonts for optimal performance
- **Font Weights**: Regular, Medium, Bold
- **Responsive Sizing**: Scales appropriately across devices

### Animations
- **Spring Animations**: Natural, bouncy interactions
- **Timing Animations**: Smooth, linear transitions
- **Gesture Animations**: Touch-responsive feedback
- **Layout Animations**: Smooth layout changes

## 🔧 Configuration

### NativeWind Setup
The app uses NativeWind for styling, which provides Tailwind CSS classes for React Native.

### Babel Configuration
```javascript
// babel.config.js
module.exports = {
  presets: ['babel-preset-expo'],
  plugins: ['nativewind/babel'],
};
```

## 📱 Features in Detail

### Animations & Interactions
- **Page Transitions**: Smooth navigation between screens
- **Micro-interactions**: Button presses, card taps, input focus
- **Loading States**: Custom spinners and skeleton screens
- **Gesture Support**: Swipe, pinch, and pan gestures
- **Haptic Feedback**: Touch feedback on supported devices

### Performance Optimizations
- **Lazy Loading**: Components load as needed
- **Image Optimization**: Efficient image loading and caching
- **Memory Management**: Proper cleanup of animations and listeners
- **Bundle Optimization**: Tree shaking and code splitting

## 🧪 Testing

Run the app on different devices and screen sizes to ensure responsive design:

```bash
# iOS Simulator
npm run ios

# Android Emulator  
npm run android

# Web (for testing)
npm run web
```

## 🚀 Deployment

### Building for Production

1. **Configure app.json**
2. **Build for iOS**: `expo build:ios`
3. **Build for Android**: `expo build:android`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Expo Team** - For the amazing development platform
- **NativeWind** - For bringing Tailwind CSS to React Native
- **React Native Reanimated** - For powerful animation capabilities
- **Unsplash** - For beautiful food photography used in the app

---

**Made with ❤️ using React Native, Expo, and NativeWind**
