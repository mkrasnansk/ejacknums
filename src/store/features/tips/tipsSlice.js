import { createSlice } from "@reduxjs/toolkit";

const dataTips = [
  {
    id: 1,
    title: "kto vyhra volby",
    tipujucich: 4,
    badge: 4,
    finalTips: [
      { titleTip: "jozo", votes: 3 },
      { titleTip: "fero", votes: 1 },
    ],
  },
  {
    id: 2,
    title: "F1 2024 vitaz - monaco",
    tipujucich: 9,
    badge: 9,
    finalTips: [
      { titleTip: "Hamilton", votes: 3 },
      { titleTip: "Perez", votes: 4 },
      { titleTip: "Alonzo", votes: 2 },
    ],
  },
];

const initialState = {
  data: dataTips,
};

export const tipsSlice = createSlice({
  name: "tips",
  initialState,
  reducers: {
    setTip: (state, action) => {
      state.numbers = action.payload.nums;
      state.date = action.payload.date;
    },
  },
});

export const { setTip } = tipsSlice.actions;

export default tipsSlice.reducer;
