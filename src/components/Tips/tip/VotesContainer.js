import { View, Text } from "react-native";
import React from "react";
import VoteItem from "./VoteItem";

const VotesContainer = ({ data }) => {
  const { finalTips } = data;
  return (
    <View className="p-2">
      {finalTips.map((vote, index) => (
        <VoteItem key={index} data={vote} />
      ))}
    </View>
  );
};

export default VotesContainer;
