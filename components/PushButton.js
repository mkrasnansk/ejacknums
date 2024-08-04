import { View, Text, TouchableOpacity } from "react-native";
import React from "react";

const PushButton = ({ cb, label = "Create new" }) => {
  return (
    <TouchableOpacity onPress={cb} className="w-1/2">
      <View className="border border-basic-subdued p-2 rounded-md">
        <Text className="text-basic-subdued text-center">{label}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default PushButton;
