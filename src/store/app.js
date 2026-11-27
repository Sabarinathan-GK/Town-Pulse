
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";

// Load saved authentication data
const getPersistedAuth = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    return {
      user,
      token,
      isUserLoggedIn: Boolean(user && token),
    };
  } catch {
    return {
      user: null,
      token: null,
      isUserLoggedIn: false,
    };
  }
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },

  preloadedState: {
    auth: getPersistedAuth(),
  },
});

// Persist authentication changes
store.subscribe(() => {
  const { user, token } = store.getState().auth;

  if (user && token) {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }
});
