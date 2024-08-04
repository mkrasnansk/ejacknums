import { View, Text } from "react-native";
import React, { useState } from "react";
import TipTitle from "./TipTitle";
import VotesContainer from "./VotesContainer";

const Tip = ({ tip }) => {
  const [open, setOpen] = useState(false);

  return (
    <View className="bg-white flex flex-col rounded ">
      <TipTitle title={tip.title} open={open} setOpen={setOpen} />
      {open && <VotesContainer data={tip} tipId={tip.matchId} />}
    </View>
  );
};

export default Tip;
