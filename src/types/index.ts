export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token?: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  status?: 'Popular' | 'New' | 'Active' | 'Featured';
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface CoursesState {
  courses: Course[];
  isLoading: boolean;
  error: string | null;
  selectedCourse: Course | null;
}

export interface FavouritesState {
  items: Course[];
}

export interface ThemeState {
  mode: 'light' | 'dark';
}

export interface RootState {
  auth: AuthState;
  courses: CoursesState;
  favourites: FavouritesState;
  theme: ThemeState;
}

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  CourseDetails: {
    course: Course;
  };
};

export type MainTabsParamList = {
  Home: undefined;
  Favourites: undefined;
  Profile: undefined;
};

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface APIResponse<T> {
  data?: T;
  message?: string;
  success: boolean;
}

export interface CoursesAPIResponse {
  products: Course[];
  total: number;
  skip: number;
  limit: number;
}
