import { View, Text } from "react-native";
import React from "react";
import VoteItem from "./VoteItem";
import { TouchableOpacity } from "react-native";
import { useDispatch } from "react-redux";
import { duxRemoveTip } from "../../../store/features/tips/tipsSlice";
import Divider from "../../Divider";

const VotesContainer = ({ data }) => {
  const { finalTips } = data;
  const dispatch = useDispatch();
  const handleRemoveNewTip = () => {
    console.log("remove", data);
    dispatch(duxRemoveTip(data.id));
  };
  const handleAddNewVote = () => {
    console.log("Add New Vote", data);
  };
  return (
    <View className="p-2 flex flex-col gap-2 ">
      <View className="flex flex-row justify-between">
        <View>
          <Text>Created</Text>
          <Text>{data.createDate}</Text>
        </View>
        <View>
          <Text>End ticket</Text>
          <Text>{data.createDate}</Text>
        </View>
      </View>
      <Divider fullWidth gap={2} />
      <View>
        {finalTips.map((vote, index) => (
          <VoteItem key={index} data={vote} />
        ))}
      </View>

      <View className="flex flex-row gap-2">
        <TouchableOpacity onPress={handleRemoveNewTip}>
          <View className="border border-icons-on-critical-subdued-base p-2 rounded-md">
            <Text className="text-icons-on-critical-subdued-base">
              Remove tip
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleAddNewVote}>
          <View className="border border-basic-base p-2 rounded-md">
            <Text>Add new vote</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VotesContainer;
