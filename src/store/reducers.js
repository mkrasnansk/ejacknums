import { combineReducers } from "@reduxjs/toolkit";
import saveNumbersReducer from "./features/numbers/saveNumbersSlice";
import winningNumbersReducer from "./features/numbers/winningNumbersSlice";
import historyNumbersReducer from "./features/numbers/historyNumbersSlice";
import themeColorsReducer from "./themes/colorsSlice";
import tipsReducer from "./features/tips/tipsSlice";
import deviceVotesReducer from "./features/tips/deviceVotesSlice";
import userReducer from "./features/user/userSlice";

const rootReducer = combineReducers({
  saveNumbers: saveNumbersReducer,
  themeColors: themeColorsReducer,
  historyNumbers: historyNumbersReducer,
  winningNumbers: winningNumbersReducer,
  tips: tipsReducer,
  user: userReducer,
  deviceVotes: deviceVotesReducer,
});
export default rootReducer;
