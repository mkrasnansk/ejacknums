import { createSlice } from "@reduxjs/toolkit";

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
			state.date = new Date().toLocaleString("sk-SK", {
				hour12: false,
			});
		},
		removeMemoriNumbers: (state) => {
			state.numbers = [];
			state.date = null;
		},
	},
});

export const { setSaveMemoriNumbers, removeMemoriNumbers } = saveNumbersSlice.actions;

export default saveNumbersSlice.reducer;
