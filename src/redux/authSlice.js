import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null },
  reducers: {
    // 🔴 REDUX: login hole user save
    setUser: (state, action) => {
      state.user = action.payload;
    },
    // 🔴 REDUX: logout hole user muche jabe
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;