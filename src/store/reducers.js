import { combineReducers } from "@reduxjs/toolkit";
import saveNumbersReducer from "./features/numbers/saveNumbersSlice";
import winningNumbersReducer from "./features/numbers/winningNumbersSlice";
import historyNumbersReducer from "./features/numbers/historyNumbersSlice";
import themeColorsReducer from "./themes/colorsSlice";

const rootReducer = combineReducers({
	saveNumbers: saveNumbersReducer,
	themeColors: themeColorsReducer,
	historyNumbers: historyNumbersReducer,
	winningNumbers: winningNumbersReducer,
});
export default rootReducer;
