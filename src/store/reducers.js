import { combineReducers } from "@reduxjs/toolkit";
import saveNumbersReducer from "./features/numbers/saveNumbersSlice";

const rootReducer = combineReducers({
	saveNumbers: saveNumbersReducer,
});
export default rootReducer;
