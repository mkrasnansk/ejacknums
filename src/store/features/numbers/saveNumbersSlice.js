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
			const options = {
				year: "numeric",
				month: "numeric",
				day: "numeric",
				hour: "numeric",
				minute: "numeric",
				second: "numeric",
				hour12: false,
				weekday: "long", // zobrazí deň v týždni (napr. "pondelok")
			};

			const formattedDate = new Date().toLocaleString("sk-SK", options);
		//	console.log(formattedDate);

			state.numbers = action.payload;
			state.date = formattedDate;
		},
		removeMemoriNumbers: (state) => {
			state.numbers = [];
			state.date = null;
		},
	},
});

export const { setSaveMemoriNumbers, removeMemoriNumbers } = saveNumbersSlice.actions;

export default saveNumbersSlice.reducer;
