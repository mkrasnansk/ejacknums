import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	primary: "#265b97",
	secondary: "#8cd0f7",
	light: "#efefef",
	contrast: "#fffdfd",
	active: "#8cd0f7",
	inactive: "#3aa2df",
	danger: "#AC2626",
	background: "#265b97",
	success: "#1c9c4f",
};

export const colorsSlice = createSlice({
	name: "themeColors",
	initialState,
});

export default colorsSlice.reducer;
