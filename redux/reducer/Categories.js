import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categories: [

  ],
  selectedCategoryId: 1,
};

const categories = createSlice({
  name: "categories",
  initialState,
  reducers: {
    resetCategories: () => {
      return initialState;
    },

    updateSelectedCategoryId: (state, action) => {
      state.selectedCategoryId = action.payload;
    },
  },
});

export const { resetCategories, updateSelectedCategoryId } = categories.actions;

export default categories.reducer;
