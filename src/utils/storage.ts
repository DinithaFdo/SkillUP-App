import AsyncStorage from "@react-native-async-storage/async-storage";
import { User, Course, RegisterData } from "../types";
import { AppDispatch } from "../redux/store";
import { restoreAuth } from "../redux/slices/authSlice";
import { restoreFavourites } from "../redux/slices/favouritesSlice";
import { setTheme } from "../redux/slices/themeSlice";

// Storage keys
const STORAGE_KEYS = {
  USER: "user",
  TOKEN: "token",
  FAVOURITES: "favourites",
  THEME: "theme",
  REGISTERED_USERS: "registered_users",
};

// Auth storage functions
export const storeAuthData = async (
  user: User,
  token: string
): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
  } catch (error) {
    console.error("Error storing auth data:", error);
  }
};

export const getStoredAuthData = async (): Promise<{
  user: User;
  token: string;
} | null> => {
  try {
    const userString = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    const token = await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);

    if (userString && token) {
      const user = JSON.parse(userString);
      return { user, token };
    }

    return null;
  } catch (error) {
    console.error("Error getting stored auth data:", error);
    return null;
  }
};

export const clearAuthData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([STORAGE_KEYS.USER, STORAGE_KEYS.TOKEN]);
  } catch (error) {
    console.error("Error clearing auth data:", error);
  }
};

// Favourites storage functions
export const storeFavourites = async (favourites: Course[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.FAVOURITES,
      JSON.stringify(favourites)
    );
  } catch (error) {
    console.error("Error storing favourites:", error);
  }
};

export const getStoredFavourites = async (): Promise<Course[]> => {
  try {
    const favouritesString = await AsyncStorage.getItem(
      STORAGE_KEYS.FAVOURITES
    );
    return favouritesString ? JSON.parse(favouritesString) : [];
  } catch (error) {
    console.error("Error getting stored favourites:", error);
    return [];
  }
};

// Theme storage functions
export const storeTheme = async (theme: "light" | "dark"): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error("Error storing theme:", error);
  }
};

export const getStoredTheme = async (): Promise<"light" | "dark" | null> => {
  try {
    const theme = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
    return theme as "light" | "dark" | null;
  } catch (error) {
    console.error("Error getting stored theme:", error);
    return null;
  }
};

// Load all stored data on app start
export const loadStoredData = async (dispatch: AppDispatch): Promise<void> => {
  try {
    // Load auth data
    const authData = await getStoredAuthData();
    if (authData) {
      dispatch(restoreAuth(authData));
    }

    // Load favourites
    const favourites = await getStoredFavourites();
    dispatch(restoreFavourites(favourites));

    // Load theme
    const theme = await getStoredTheme();
    if (theme) {
      dispatch(setTheme(theme));
    }
  } catch (error) {
    console.error("Error loading stored data:", error);
  }
};

// Local user registration storage functions
interface StoredUser {
  id: number;
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

export const storeRegisteredUser = async (
  userData: RegisterData & { id: number }
): Promise<void> => {
  try {
    const usersString = await AsyncStorage.getItem(
      STORAGE_KEYS.REGISTERED_USERS
    );
    const users: StoredUser[] = usersString ? JSON.parse(usersString) : [];

    // Check if username already exists
    const existingUser = users.find(
      (u) => u.username === userData.username || u.email === userData.email
    );
    if (existingUser) {
      throw new Error("Username or email already exists");
    }

    // Add new user
    users.push({
      id: userData.id,
      username: userData.username,
      email: userData.email,
      password: userData.password, // In production, this should be hashed
      firstName: userData.firstName,
      lastName: userData.lastName,
      gender: "male", // Default gender
      image: `https://robohash.org/${userData.username}`,
    });

    await AsyncStorage.setItem(
      STORAGE_KEYS.REGISTERED_USERS,
      JSON.stringify(users)
    );
  } catch (error) {
    console.error("Error storing registered user:", error);
    throw error;
  }
};

export const validateLocalUser = async (
  username: string,
  password: string
): Promise<StoredUser | null> => {
  try {
    const usersString = await AsyncStorage.getItem(
      STORAGE_KEYS.REGISTERED_USERS
    );
    if (!usersString) return null;

    const users: StoredUser[] = JSON.parse(usersString);
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    return user || null;
  } catch (error) {
    console.error("Error validating local user:", error);
    return null;
  }
};
