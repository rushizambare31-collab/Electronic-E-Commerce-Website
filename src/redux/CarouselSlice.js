import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentIndex: 0,

  slides: [
    {
      id: 1,
      title: "Laptop",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    },
    {
      id: 2,
      title: "Smartphone",
      image:
        "https://img.freepik.com/premium-photo/entertainment-wallpapers-mobiles_1106493-263308.jpg",
    },
    {
      id: 3,
      title: "Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
    {
      id: 4,
      title: "Smart Watch",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      id: 5,
      title: "Camera",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    },
  ],
};

const carouselSlice = createSlice({
  name: "carousel",

  initialState,

  reducers: {

    nextSlide: (state) => {
      state.currentIndex =
        (state.currentIndex + 1) % state.slides.length;
    },

    prevSlide: (state) => {
      state.currentIndex =
        state.currentIndex === 0
          ? state.slides.length - 1
          : state.currentIndex - 1;
    },

    goToSlide: (state, action) => {
      state.currentIndex = action.payload;
    },

  },
});

export const {
  nextSlide,
  prevSlide,
  goToSlide,
} = carouselSlice.actions;

export default carouselSlice.reducer;
