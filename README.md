# SkillUp - React Native Learning App

A comprehensive mobile learning application built with React Native and Expo CLI, designed for the Campus & Education Tech domain.

## 🚀 Features

### ✅ Authentication System
- **Login & Register**: Complete user authentication with form validation
- **Form Validation**: Client-side validation using Yup
- **Secure Storage**: JWT token and user data stored with AsyncStorage
- **Fake API Integration**: Uses DummyJSON API for authentication

### ✅ Navigation Structure
- **Stack Navigator**: Authentication and Main stacks
- **Bottom Tabs**: Home, Favourites, and Profile tabs
- **Deep Linking**: Seamless navigation between screens

### ✅ Course Management
- **Dynamic Course List**: Fetches courses from DummyJSON API
- **Course Details**: Detailed view with images, ratings, and descriptions
- **Status Labels**: Random status indicators (Popular, New, Active, Featured)
- **Pull-to-Refresh**: Refresh course data with swipe gesture

### ✅ Favourites System
- **Add/Remove Favourites**: Heart icon toggle functionality
- **Redux State Management**: Centralized favourites management
- **Persistent Storage**: Favourites saved to AsyncStorage
- **Favourites Tab**: Dedicated screen to view saved courses

### ✅ State Management
- **Redux Toolkit**: Modern Redux implementation
- **Multiple Slices**: 
  - `authSlice` - User authentication state
  - `coursesSlice` - Course data management
  - `favouritesSlice` - Favourites management
  - `themeSlice` - Theme preferences

### ✅ UI/UX Excellence
- **Modern Design**: Clean, professional interface
- **Dark/Light Themes**: Complete theme switching support
- **Responsive Layout**: Adapts to different screen sizes
- **Feather Icons**: Beautiful, consistent iconography
- **Smooth Animations**: Native transitions and gestures

### ✅ Advanced Features
- **Dark Mode Toggle**: Theme switcher in Profile screen
- **Persistent Themes**: Theme preference saved to storage
- **User Profile**: Complete profile management
- **Statistics**: Course completion tracking
- **Error Handling**: Comprehensive error management

## 📱 Screenshots

### Authentication Flow
- Login screen with form validation
- Registration with comprehensive form fields
- Secure token-based authentication

### Main Application
- Home screen with course grid
- Course details with image gallery
- Favourites management
- Profile with dark mode toggle

## 🛠️ Technology Stack

### Core Technologies
- **React Native**: Cross-platform mobile framework
- **Expo CLI**: Development platform and tools
- **TypeScript**: Type-safe development

### Navigation
- **React Navigation 6**: Latest navigation library
- **Stack Navigator**: Screen stack management
- **Bottom Tabs**: Tab-based navigation

### State Management
- **Redux Toolkit**: Modern Redux implementation
- **React-Redux**: React bindings for Redux
- **AsyncStorage**: Persistent local storage

### Networking & APIs
- **Axios**: HTTP client for API calls
- **DummyJSON API**: Fake backend for development

### Form Management
- **Formik**: Form state management
- **Yup**: Schema validation library

### UI Components
- **@expo/vector-icons**: Icon library
- **React Native Gesture Handler**: Touch gestures
- **React Native Safe Area Context**: Safe area management

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── CourseCard.tsx  # Course display card
├── navigation/         # Navigation configuration
│   ├── AuthStack.tsx   # Authentication navigation
│   ├── MainStack.tsx   # Main app navigation
│   ├── MainTabs.tsx    # Bottom tab navigation
│   └── RootNavigator.tsx # Root navigation wrapper
├── redux/              # State management
│   ├── slices/         # Redux slices
│   │   ├── authSlice.ts
│   │   ├── coursesSlice.ts
│   │   ├── favouritesSlice.ts
│   │   └── themeSlice.ts
│   ├── hooks.ts        # Typed Redux hooks
│   └── store.ts        # Redux store configuration
├── screens/            # Application screens
│   ├── CourseDetailsScreen.tsx
│   ├── FavouritesScreen.tsx
│   ├── HomeScreen.tsx
│   ├── LoginScreen.tsx
│   ├── ProfileScreen.tsx
│   └── RegisterScreen.tsx
├── services/           # API services
│   └── api.ts          # HTTP client and endpoints
├── styles/             # Styling and themes
│   └── theme.ts        # Theme configuration
├── types/              # TypeScript definitions
│   └── index.ts        # Application types
└── utils/              # Utility functions
    └── storage.ts      # AsyncStorage helpers
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skillup-learn-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

### Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web

## 🔧 Configuration

### API Endpoints
The app uses DummyJSON API for development:
- **Login**: `https://dummyjson.com/auth/login`
- **Register**: `https://dummyjson.com/users/add`
- **Courses**: `https://dummyjson.com/products?limit=20`

### Environment Variables
Create a `.env` file for custom configuration:
```env
API_BASE_URL=https://dummyjson.com
```

## 🎨 Theming

The app supports comprehensive theming with:
- Light and dark color schemes
- Responsive design system
- Consistent typography
- Material Design shadows
- Adaptive spacing system

### Theme Structure
```typescript
interface Theme {
  colors: {
    primary, secondary, success, warning, danger,
    background, surface, card, text, textSecondary,
    border, placeholder, disabled, shadow
  },
  typography: { h1, h2, h3, h4, body1, body2, caption, button },
  spacing: { xs, sm, md, lg, xl, xxl },
  borderRadius: { small, medium, large, xlarge, round },
  shadows: { small, medium, large }
}
```

## 🔒 Authentication Flow

1. **Login Process**:
   - User enters credentials
   - Form validation with Yup
   - API call to DummyJSON
   - Store JWT token and user data
   - Navigate to main app

2. **Registration Process**:
   - User fills registration form
   - Client-side validation
   - API call to create user
   - Success message and redirect to login

3. **Session Management**:
   - Token stored in AsyncStorage
   - Automatic login on app restart
   - Secure logout with data cleanup

## 📊 State Management Architecture

### Redux Slices

#### AuthSlice
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

#### CoursesSlice
```typescript
interface CoursesState {
  courses: Course[];
  isLoading: boolean;
  error: string | null;
  selectedCourse: Course | null;
}
```

#### FavouritesSlice
```typescript
interface FavouritesState {
  items: Course[];
}
```

#### ThemeSlice
```typescript
interface ThemeState {
  mode: 'light' | 'dark';
}
```

## 🎯 Key Features Implementation

### Favourites System
- Redux-based state management
- AsyncStorage persistence
- Real-time UI updates
- Heart icon animations

### Course Display
- Dynamic API data loading
- Image galleries
- Rating systems
- Status indicators
- Pull-to-refresh

### Dark Mode
- System-wide theme switching
- Persistent preference storage
- Smooth theme transitions
- Complete UI adaptation

### Form Validation
- Yup schema validation
- Real-time error display
- Accessibility compliance
- User-friendly error messages

## 🧪 Testing

### Test User Credentials
For testing the login functionality, use:
- **Username**: `kminchelle`
- **Password**: `0lelplR`

### Mock Data
The app uses DummyJSON's product data as course content, with additional fields:
- Random status labels
- Enhanced descriptions
- Rating systems
- Category classifications

## 🚀 Deployment

### Expo Build
```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android

# Create production build
expo build:web
```

### App Store Deployment
1. Configure app.json with store metadata
2. Generate production builds
3. Upload to respective app stores
4. Configure store listings

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **DummyJSON** for providing the mock API
- **Expo Team** for the excellent development platform
- **React Navigation** for smooth navigation experience
- **Redux Toolkit** for simplified state management

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**SkillUp** - Empowering learners with modern mobile education technology! 📚✨
