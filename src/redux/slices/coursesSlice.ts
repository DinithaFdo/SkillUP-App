import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Course, CoursesState } from '../../types';

const initialState: CoursesState = {
  courses: [],
  isLoading: false,
  error: null,
  selectedCourse: null,
};

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    fetchCoursesStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchCoursesSuccess: (state, action: PayloadAction<Course[]>) => {
      state.isLoading = false;
      state.courses = action.payload;
      state.error = null;
    },
    fetchCoursesFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    setSelectedCourse: (state, action: PayloadAction<Course | null>) => {
      state.selectedCourse = action.payload;
    },
    clearCoursesError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchCoursesStart,
  fetchCoursesSuccess,
  fetchCoursesFailure,
  setSelectedCourse,
  clearCoursesError,
} = coursesSlice.actions;

export default coursesSlice.reducer;
