import { createSlice } from "@reduxjs/toolkit";

const getInitialTheme = () => {
  const saved = localStorage.getItem("zaptro-theme");
  return saved || "dark";
};

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    mode: getInitialTheme(),
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
      localStorage.setItem("zaptro-theme", state.mode);
      document.documentElement.className = state.mode;
    },
    setTheme: (state, action) => {
      state.mode = action.payload;
      localStorage.setItem("zaptro-theme", state.mode);
      document.documentElement.className = state.mode;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
