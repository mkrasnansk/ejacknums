import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    initUserDb: (state, action) => {
      // console.log(action.payload, "action.payload");
      state.data = action.payload;
    },
  },
});

export const { initUserDb } = userSlice.actions;

export default userSlice.reducer;
