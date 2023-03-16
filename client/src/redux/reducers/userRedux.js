import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    currentUser: {
      username : null,
      token : null
    },
    isAuthenticated: false,
    isFetching: false,
    error: false,
  },
  reducers: {
    loginStart: (state) => {
      state.isFetching = true;
    },
    loginSuccess: (state, action) => {
      state.isFetching = false;
      state.currentUser.username = action.payload.username;
      state.currentUser.token = action.payload.token;
      state.isAuthenticated = true;
    },
    loginFailure: (state) => {
      state.isFetching = false;
      state.error = true;
    },
    logout : (state) => {
      state.currentUser.username = null;
      state.currentUser.token = null;
      state.isAuthenticated = false;
    }
  },
});

export const { loginStart, loginSuccess, loginFailure, logout} = userSlice.actions;
export default userSlice.reducer;
