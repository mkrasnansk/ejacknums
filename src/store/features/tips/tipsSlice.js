import { createSlice } from "@reduxjs/toolkit";
import uuid from "react-native-uuid";

const dataTips = [
  {
    id: uuid.v4(),
    title: "kto vyhra volby",
    tipujucich: 4,
    createDate:
      new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
    endDate:
      new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
    badge: 4,
    finalTips: [
      { id: 1, titleTip: "jozo", votes: 3, checked: false },
      { id: 2, titleTip: "fero", votes: 1, checked: false },
    ],
  },
  {
    id: uuid.v4(),
    title: "F1 2024 vitaz - monaco",
    tipujucich: 9,
    createDate:
      new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
    endDate:
      new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
    badge: 9,
    finalTips: [
      { id: 1, titleTip: "Hamilton", votes: 3, checked: false },
      { id: 2, titleTip: "Perez", votes: 4, checked: false },
      { id: 3, titleTip: "Alonzo", votes: 2, checked: false },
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
    duxCreateNewTip: (state, action) => {
      state.data = [
        ...state.data,
        {
          id: uuid.v4(),
          title: action.payload,
          tipujucich: 0,
          createDate:
            new Date().toLocaleDateString() +
            " " +
            new Date().toLocaleTimeString(),
          endDate:
            new Date().toLocaleDateString() +
            " " +
            new Date().toLocaleTimeString(),
          badge: 0,
          finalTips: [],
        },
      ];
    },
    duxRemoveTip: (state, action) => {
      state.data = state.data.filter((e) => e.id !== action.payload);
    },
  },
});

export const { duxCreateNewTip, duxRemoveTip } = tipsSlice.actions;

export default tipsSlice.reducer;
