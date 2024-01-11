import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	numbers: [],
};

export const saveNumbersSlice = createSlice({
	name: "saveNumbers",
	initialState,
	reducers: {
		setSaveMemoriNumbers: (state, action) => {
			state.numbers = action.payload;
		},
		removeMemoriNumbers: (state) => {
			state.numbers = [];
		},
	},
});

export const { setSaveMemoriNumbers, removeMemoriNumbers } = saveNumbersSlice.actions;

export default saveNumbersSlice.reducer;
