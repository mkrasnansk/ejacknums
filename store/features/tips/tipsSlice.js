import { createSlice } from "@reduxjs/toolkit";
import moment from "moment";

// const dataTips = [
//   {
//     id: uuid.v4(),
//     title: "kto vyhra volby",
//     tipujucich: 4,
//     createdate:
//       new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
//     endDate:
//       new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
//     badge: 4,
//     finaltips: [
//       { id: 1, titleTip: "jozo", votes: 3, checked: false },
//       { id: 2, titleTip: "fero", votes: 1, checked: false },
//     ],
//   },
// ];

const initialState = {
  data: [],
};

export const tipsSlice = createSlice({
  name: "tips",
  initialState,
  reducers: {
    initTipsDb: (state, action) => {
      if (action.payload.length) {
        state.data = action.payload.map((e) => {
          const finalTipsArr = !!e.finaltips
            ? `[${e.finaltips.replaceAll("}", "},")}]`.replace(",]", "]")
            : "[]";
          return {
            ...e,
            finaltips: JSON.parse(finalTipsArr),
          };
        });
      }
    },
    duxCreateNewTip: (state, action) => {
      state.data = [
        ...state.data,
        {
          id: action.payload.id,
          title: action.payload.title,
          description: action.payload.description,
          tipujucich: 0,
          createdate: moment(),
          budget: 0,
          finaltips: [],
          matchId: action.payload.id,
        },
      ];
    },
    duxAddNewVote: (state, action) => {
      state.data = state.data.map((e) => {
        if (e.matchId === action.payload.id) {
          e.finaltips.push(action.payload.vote);
          return e;
        } else {
          return e;
        }
      });
    },
    duxRemoveTip: (state, action) => {
      state.data = state.data.filter((e) => e.matchId !== action.payload);
    },
  },
});

export const { duxCreateNewTip, duxRemoveTip, initTipsDb, duxAddNewVote } =
  tipsSlice.actions;

export default tipsSlice.reducer;
