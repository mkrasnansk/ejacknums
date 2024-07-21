import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: null,
};

export const deviceVotesSlice = createSlice({
  name: "deviceVotes",
  initialState,
  reducers: {
    initDeviceVotesDb: (state, action) => {
    //   console.log(action.payload, "action.payload VOTES");
      state.data = action.payload.map((e) => {
        return { voteId: e.voteid, tipId: e.subjectid };
      });
    },
    setDeviceVotes: (state, action) => {
    //   console.log(action.payload, "SET");
      state.data = [...state.data, action.payload];
    },
    removeDeviceVote: (state, action) => {
    //   console.log(action.payload, "REMOVE");
      state.data = state.data.filter((e) => e.voteId !== action.payload.voteId);
    },
  },
});

export const { initDeviceVotesDb, setDeviceVotes, removeDeviceVote } =
  deviceVotesSlice.actions;

export default deviceVotesSlice.reducer;
