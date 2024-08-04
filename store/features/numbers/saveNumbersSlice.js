import { createSlice } from "@reduxjs/toolkit";
import { customFormatDate } from "../../../helpers/customFormatDate";

const initialState = {
	numbers: [],
	date: null,
};

export const saveNumbersSlice = createSlice({
	name: "saveNumbers",
	initialState,
	reducers: {
		setSaveMemoriNumbers: (state, action) => {
			state.numbers = action.payload;
			state.date = customFormatDate();
		},
		removeMemoriNumbers: (state) => {
			state.numbers = [];
			state.date = null;
		},
	},
});

export const { setSaveMemoriNumbers, removeMemoriNumbers } = saveNumbersSlice.actions;

export default saveNumbersSlice.reducer;
