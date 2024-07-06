import { View, Text } from "react-native";
import React from "react";

export default function DateItem({ date, detail = null }) {
  console.log(detail);
  return !!detail ? (
    <View className="flex flex-row border border-borders-basic-subdued items-center">
      <View className="border-r h-full p-0.5 border-borders-basic-subdued">
        {Array.from(detail.dayText).map((char, idx) => {
          return (
            idx < 3 && (
              <View key={idx}>
                <Text className="text-center  text-[10px] font-thin">
                  {char}
                </Text>
              </View>
            )
          );
        })}
      </View>
      <View className="flex flex-col items-center border-r  border-borders-basic-subdued ">
        <View className="flex flex-row items-center border-b  border-borders-basic-subdued ">
          <View className="border-r  p-0.5 border-borders-basic-subdued">
            <Text className="text-center text-[5px] font-thin">day</Text>
            <Text className="text-center  text-xs font-light">
              {detail.day}
            </Text>
          </View>
          <View className="p-0.5">
            <Text className="text-center text-[5px] font-thin">month</Text>
            <Text className="text-center  text-xs font-light">
              {detail.month}
            </Text>
          </View>
        </View>
        <View className=" p-0.5 ">
          <Text className="text-center  text-xs font-light">{detail.time}</Text>
        </View>
      </View>
      <View className="border-r p-0.5 border-borders-basic-subdued">
        {Array.from(detail.year).map((char, idx) => {
          return (
            <View key={idx}>
              <Text className="text-center  text-[7px] font-thin">{char}</Text>
            </View>
          );
        })}
      </View>
    </View>
  ) : (
    <View>
      <Text className="text-center mb-1 text-xs font-light">{date}</Text>
    </View>
  );
}
