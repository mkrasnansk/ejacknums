import { createSlice } from "@reduxjs/toolkit";
import {
  customFormatDate,
  customFormatDetailDate,
} from "../../../helpers/customFormatDate";

const initialState = [];

export const historyNumbersSlice = createSlice({
  name: "historyNumbers",
  initialState,
  reducers: {
    saveHistoryNumber: (state, action) => {
      state = [
        ...state,
        {
          id: Math.random() * Math.random(),
          like: false,
          ...action.payload,
          date: customFormatDate(),
          detailDate: customFormatDetailDate(),
        },
      ];
      return state;
    },
    updateHistoryNumberById: (state, action) => {
      state = state.map((e) =>
        e.id === action.payload.id ? action.payload : e
      );
      return state;
    },
    removeHistoryNumberById: (state, action) => {
      state = state.filter((num) => num.id !== action.payload);
      return state;
    },
  },
});

export const {
  saveHistoryNumber,
  updateHistoryNumberById,
  removeHistoryNumberById,
} = historyNumbersSlice.actions;

export default historyNumbersSlice.reducer;
