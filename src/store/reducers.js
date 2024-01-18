import { combineReducers } from "@reduxjs/toolkit";
import saveNumbersReducer from "./features/numbers/saveNumbersSlice";
import historyNumbersReducer from "./features/numbers/historyNumbersSlice";
import themeColorsReducer from "./themes/colorsSlice";

const rootReducer = combineReducers({
	saveNumbers: saveNumbersReducer,
	themeColors: themeColorsReducer,
	historyNumbers: historyNumbersReducer,
});
export default rootReducer;
