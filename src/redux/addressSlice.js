
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* =========================
   ASYNC THUNK : GET ADDRESS
========================= */

export const fetchCurrentAddress = createAsyncThunk(
  "address/fetchCurrentAddress",
  async (_, { rejectWithValue }) => {       // haee koii valuee nahi lenii hee isliyee async ke brackett kee bichh me rejectWithValue ko pass kiya hai , agar humko koi valuee lenii hoti to usko bhi pass kar sakte thee
    try {
      // 1. Get latitude & longitude
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude, longitude } = position.coords;

      // 2. Reverse geocoding API
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

      const response = await axios.get(url);
      console.log(response);
      
      return {
        latitude,
        longitude,
        address: response.data.display_name,
        fullData: response.data,
      };  
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/* =========================
   SLICE
========================= */
const addressSlice = createSlice({
  name: "address",
  initialState: {
    loading: false,
    address: null,
    latitude: null,
    longitude: null,
    error: null,
  },
  reducers: {
    clearAddress: (state) => {
      state.address = null;
      state.latitude = null;
      state.longitude = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentAddress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrentAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.address = action.payload.address;
        state.latitude = action.payload.latitude;
        state.longitude = action.payload.longitude;
      })
      .addCase(fetchCurrentAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAddress } = addressSlice.actions;
export default addressSlice.reducer;




