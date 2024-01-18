import { combineReducers } from "@reduxjs/toolkit";
import saveNumbersReducer from "./features/numbers/saveNumbersSlice";
import themeColorsReducer from './themes/colorsSlice'

const rootReducer = combineReducers({
	saveNumbers: saveNumbersReducer,
	themeColors: themeColorsReducer,
});
export default rootReducer;
