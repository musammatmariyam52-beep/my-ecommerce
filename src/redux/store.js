import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";
import authReducer from "./authSlice";
import shopReducer from "./shopSlice"; // 🔴 REDUX

// 🔴 REDUX: shob slice ekhane jora lage
export const makeStore = () =>
  configureStore({
    reducer: {
      products: productsReducer, // Flash Sales
      cart: cartReducer, // Add To Cart
      wishlist: wishlistReducer, // heart button
      auth: authReducer, // login kora user
      shop: shopReducer, // Shop page
    },
  });