import { View, Text, Pressable, TouchableOpacity } from "react-native";
import React from "react";

const AddButton = ({ openForm }) => {
  const handlePressNewTip = () => {
    console.log("create new tip");
    openForm(true);
  };

  return (
    <TouchableOpacity onPress={handlePressNewTip}>
      <View className="border border-basic-base p-4 rounded-md">
        <Text className="text-center text-on-basic-blended">
          Create new tip
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default AddButton;
