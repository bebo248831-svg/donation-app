import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  profilimage: require("../assets/image/photo_3.png"),
};

const UserSlice = createSlice({
  name: "User",
  initialState,
  reducers: {
    logIn: (state, action) => {
      return {
        ...state,
        isLoggedIn: true,
        ...action.payload,
      };
    },

    resetInitialState: () => {
      return initialState;
    },
  },
});

export const { logIn, resetInitialState } = UserSlice.actions;
export default UserSlice.reducer;
