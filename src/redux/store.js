import { configureStore } from "@reduxjs/toolkit";
import addressReducer from "./addressSlice";
import carouselReducer from "./CarouselSlice";
import themeReducer from "./themeSlice";
import productsReducer from "./productsSlice";
import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";

const store = configureStore({
  reducer: {
    address: addressReducer,
    carousel: carouselReducer,
    theme: themeReducer,
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});

export default store;