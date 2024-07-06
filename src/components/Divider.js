import { View, Text } from "react-native";
import React from "react";
import { cn } from "../helpers/utils";

export default function Divider({ gap = 6 }) {
  return (
    <View
      className={cn(`flex flex-row gap-3 w-4/5`, gap === 2 ? "my-2" : "my-6")}
    >
      <View className=" w-full  border-t border-borders-basic-subdued"></View>
    </View>
  );
}
