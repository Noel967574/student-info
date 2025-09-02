import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    user: userReducer, // ✅ make sure this key matches your selector
    auth: authReducer,
  },
});
