import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { generateExtendedProducts } from "../data/productGenerator";

const API_BASE = "https://dummyjson.com";

// Fetch base products from DummyJSON API
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const categories = ["smartphones", "laptops", "tablets", "mobile-accessories", "mens-watches", "womens-watches"];
      const requests = categories.map((cat) =>
        axios.get(`${API_BASE}/products/category/${cat}?limit=50`)
      );
      const responses = await Promise.all(requests);
      let apiProducts = [];
      responses.forEach((res) => {
        apiProducts = [...apiProducts, ...res.data.products];
      });

      // Normalize API categories
      apiProducts = apiProducts.map((p) => {
        let cat = p.category;
        if (cat === "mobile-accessories") cat = "accessories";
        if (cat === "mens-watches" || cat === "womens-watches") cat = "watches";
        return { ...p, category: cat };
      });

      // Merge with extended generated products
      const extended = generateExtendedProducts();
      return [...apiProducts, ...extended];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Fetch single product
export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id, { getState, rejectWithValue }) => {
    try {
      // First check local state
      const { products } = getState().products;
      const found = products.find((p) => p.id === Number(id));
      if (found) return found;
      // Fallback to API
      const res = await axios.get(`${API_BASE}/products/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    filteredProducts: [],
    singleProduct: null,
    activeCategory: "all",
    sortBy: "default",
    searchQuery: "",
    loading: false,
    singleLoading: false,
    error: null,
    page: 1,
    perPage: 12,
  },
  reducers: {
    setCategory: (state, action) => {
      state.activeCategory = action.payload;
      state.page = 1;
      applyFilters(state);
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
      applyFilters(state);
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.page = 1;
      applyFilters(state);
    },
    clearFilters: (state) => {
      state.activeCategory = "all";
      state.sortBy = "default";
      state.searchQuery = "";
      state.page = 1;
      state.filteredProducts = [...state.products];
    },
    loadMore: (state) => {
      state.page += 1;
    },
    clearSingleProduct: (state) => {
      state.singleProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        state.filteredProducts = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.singleLoading = true;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.singleLoading = false;
        state.singleProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.singleLoading = false;
        state.error = action.payload;
      });
  },
});

function applyFilters(state) {
  let result = [...state.products];

  // Category filter
  if (state.activeCategory !== "all") {
    result = result.filter((p) => p.category === state.activeCategory);
  }

  // Search filter
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (state.sortBy) {
    case "price-low":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating-low":
      result.sort((a, b) => a.rating - b.rating);
      break;
    case "rating-high":
      result.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  state.filteredProducts = result;
}

export const { setCategory, setSortBy, setSearchQuery, clearFilters, loadMore, clearSingleProduct } =
  productsSlice.actions;
export default productsSlice.reducer;
