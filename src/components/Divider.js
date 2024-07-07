import { View, Text } from "react-native";
import React from "react";
import { cn } from "../helpers/utils";

export default function Divider({ gap = 6, fullWidth = false }) {
  return (
    <View
      className={cn(
        fullWidth ? "w-full" : " w-4/5",
        `flex flex-row gap-3`,
        gap === 2 ? "my-2" : gap === 1 ? "my-1" : "my-6"
      )}
    >
      <View className=" w-full  border-t border-borders-basic-subdued"></View>
    </View>
  );
}
