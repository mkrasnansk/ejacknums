import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	numbers: [],
	date: null,
};

export const winningNumbersSlice = createSlice({
	name: "winningNumbers",
	initialState,
	reducers: {
		setWinningNumbers: (state, action) => {
			state.numbers = action.payload.nums;
			state.date = action.payload.date;
		},
	},
});

export const { setWinningNumbers } = winningNumbersSlice.actions;

export default winningNumbersSlice.reducer;
