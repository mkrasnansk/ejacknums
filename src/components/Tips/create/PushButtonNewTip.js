import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useDispatch } from "react-redux";
import { duxCreateNewTip } from "../../../store/features/tips/tipsSlice";

const PushButtonNewTip = ({ setModalVisible, value }) => {
  const dispatch = useDispatch();
  const handleAddTip = () => {
    setModalVisible(false);
    dispatch(duxCreateNewTip(value));
  };

  return (
    <TouchableOpacity onPress={handleAddTip} className="w-1/2">
      <View className="border border-basic-subdued p-2 rounded-md">
        <Text className="text-basic-subdued text-center">Create new tip</Text>
      </View>
    </TouchableOpacity>
  );
};

export default PushButtonNewTip;
