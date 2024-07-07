import { View, Text } from "react-native";
import React from "react";
import Tip from "./tip/Tip";
import { useSelector } from "react-redux";

const DxTips = () => {
  const dataTips = useSelector((state) => state.tips.data);
  return (
    <View className="flex-1 w-full p-2 gap-2 ">
      {dataTips.map((item, index) => {
        return <Tip tip={item} key={index} />;
      })}
    </View>
  );
};

export default DxTips;
