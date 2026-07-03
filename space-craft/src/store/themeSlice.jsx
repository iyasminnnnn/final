import { createSlice } from '@reduxjs/toolkit';

// 1. Get initial state from localStorage
const getStoredTheme = () => {
  const saved = localStorage.getItem('isDarkMode');
  return saved !== null ? JSON.parse(saved) : false;
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    isDarkMode: getStoredTheme(),
  },
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
      // 2. Save to localStorage every time it toggles
      localStorage.setItem('isDarkMode', JSON.stringify(state.isDarkMode));
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;