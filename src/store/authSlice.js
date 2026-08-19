import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isUserLoggedIn:
    localStorage.getItem("isUserLogin") === "true"
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {

    login: (state) => {
      state.isUserLoggedIn = true;

      localStorage.setItem(
        "isUserLogin",
        "true"
      );
    },

    logout: (state) => {
      state.isUserLoggedIn = false;

      localStorage.removeItem(
        "isUserLogin"
      );
    }

  }
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;