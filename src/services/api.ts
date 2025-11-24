import axios from "axios";
import {
  LoginData,
  RegisterData,
  User,
  CoursesAPIResponse,
  Course,
} from "../types";
import { storeRegisteredUser, validateLocalUser } from "../utils/storage";

const API_BASE_URL = "https://dummyjson.com";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = null; // Will be managed by Redux
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  login: async (
    credentials: LoginData
  ): Promise<{ user: User; token: string }> => {
    try {
      // First, check if user exists in local storage (registered users)
      const localUser = await validateLocalUser(
        credentials.username,
        credentials.password
      );

      if (localUser) {
        // User found in local storage
        const token = `local-token-${Date.now()}`; // Generate a simple token
        return {
          user: {
            id: localUser.id,
            username: localUser.username,
            email: localUser.email,
            firstName: localUser.firstName,
            lastName: localUser.lastName,
            gender: localUser.gender,
            image: localUser.image,
          },
          token,
        };
      }

      // If not found locally, try DummyJSON API (for testing with demo users)
      const response = await api.post("/auth/login", credentials);
      const { id, username, email, firstName, lastName, gender, image, token } =
        response.data;

      return {
        user: {
          id,
          username,
          email,
          firstName,
          lastName,
          gender,
          image,
        },
        token,
      };
    } catch (error: any) {
      throw new Error("Invalid credentials");
    }
  },

  register: async (userData: RegisterData): Promise<User> => {
    try {
      // Generate a unique ID
      const id = Date.now();

      // Store user locally
      await storeRegisteredUser({ ...userData, id });

      return {
        id,
        username: userData.username,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        gender: "male",
        image: `https://robohash.org/${userData.username}`,
      };
    } catch (error: any) {
      throw new Error(error.message || "Registration failed");
    }
  },
};

// Courses API endpoints
export const coursesAPI = {
  fetchCourses: async (limit: number = 20): Promise<Course[]> => {
    try {
      const response = await api.get<CoursesAPIResponse>(
        `/products?limit=${limit}`
      );

      // Add random status to each course
      const statusOptions = ["Popular", "New", "Active", "Featured"] as const;

      const coursesWithStatus = response.data.products.map((product) => ({
        ...product,
        status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
      }));

      return coursesWithStatus;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch courses"
      );
    }
  },
};

export default api;
