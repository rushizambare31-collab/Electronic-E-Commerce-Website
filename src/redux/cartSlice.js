import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity += 1;
        existing.totalPrice = existing.quantity * existing.price;
        toast.success(`${product.title} quantity increased!`, {
          icon: "🛒",
          duration: 2000,
        });
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          brand: product.brand || "",
          quantity: 1,
          totalPrice: product.price,
        });
        toast.success(`${product.title} added to cart!`, {
          icon: "🛒",
          duration: 2000,
        });
      }

      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce((sum, i) => sum + i.totalPrice, 0);
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        toast.error(`${item.title} removed from cart`, {
          icon: "🗑️",
          duration: 2000,
        });
      }
      state.items = state.items.filter((i) => i.id !== id);
      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce((sum, i) => sum + i.totalPrice, 0);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item && quantity > 0) {
        item.quantity = quantity;
        item.totalPrice = item.quantity * item.price;
      } else if (item && quantity <= 0) {
        state.items = state.items.filter((i) => i.id !== id);
      }
      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce((sum, i) => sum + i.totalPrice, 0);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      toast.success("Order placed successfully! 🎉", {
        icon: "✅",
        duration: 3000,
      });
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
