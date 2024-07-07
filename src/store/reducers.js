import { combineReducers } from "@reduxjs/toolkit";
import saveNumbersReducer from "./features/numbers/saveNumbersSlice";
import winningNumbersReducer from "./features/numbers/winningNumbersSlice";
import historyNumbersReducer from "./features/numbers/historyNumbersSlice";
import themeColorsReducer from "./themes/colorsSlice";
import tipsReducer from "./features/tips/tipsSlice";

const rootReducer = combineReducers({
  saveNumbers: saveNumbersReducer,
  themeColors: themeColorsReducer,
  historyNumbers: historyNumbersReducer,
  winningNumbers: winningNumbersReducer,
  tips: tipsReducer,
});
export default rootReducer;
