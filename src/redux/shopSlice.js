import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const BASE_URL = "https://dummyjson.com/products";

// 🔴 REDUX: category, page ar limit onujayi product ane
export const fetchShopProducts = createAsyncThunk(
  "shop/fetchProducts",
  async ({ category, page, limit }) => {
    const skip = (page - 1) * limit;
    const url =
      category === "all"
        ? `${BASE_URL}?limit=${limit}&skip=${skip}`
        : `${BASE_URL}/category/${category}?limit=${limit}&skip=${skip}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json(); // { products, total, skip, limit }
  }
);

// 🔴 REDUX: sidebar-er category list
export const fetchCategories = createAsyncThunk(
  "shop/fetchCategories",
  async () => {
    const res = await fetch(`${BASE_URL}/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json(); // [{ slug, name, url }]
  }
);

const shopSlice = createSlice({
  name: "shop",
  initialState: {
    items: [],
    total: 0,
    status: "idle", // idle | loading | succeeded | failed
    error: null,
    requestId: null, // purono response jate notun data override na kore

    categories: [],
    categoriesStatus: "idle",

    selectedCategory: "all",
    page: 1,
    limit: 6,
  },
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.page = 1; // category bodlale abar prothom page
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
      state.page = 1; // koyta dekhabe bodlale abar prothom page
    },
  },
  extraReducers: (builder) => {
    builder
      // ----- products -----
      .addCase(fetchShopProducts.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchShopProducts.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return; // purono response, ignore
        state.status = "succeeded";
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchShopProducts.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;
        state.status = "failed";
        state.error = action.error.message;
      })
      // ----- categories -----
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatus = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatus = "succeeded";
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categoriesStatus = "failed";
      });
  },
});

export const { setCategory, setPage, setLimit } = shopSlice.actions;
export default shopSlice.reducer;