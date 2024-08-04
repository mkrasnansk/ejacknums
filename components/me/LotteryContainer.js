import React from "react";
import { Text, View } from "react-native";
import { useSelector } from "react-redux";
import { MyNumbers } from "./MyNumbers";
import Divider from "../Divider";

export const LotteryContainer = () => {
  const memoriNumbers = useSelector((state) => state.saveNumbers);

  return (
    <View className="flex-1 justify-center items-center space-y-5">
      <Divider />
      <View className="flex flex-col gap-2 mb-4 ">
        <View>
          {!!memoriNumbers.numbers.length && (
            <Text className="text-basic-base text-lg text-center">
              Uložené čísla
            </Text>
          )}
          {!!memoriNumbers.date && (
            <Text className="text-basic-base text-center">
              {memoriNumbers.date}
            </Text>
          )}
        </View>
        <View className="flex flex-row gap-1 ">
          {!!memoriNumbers.numbers.length &&
            memoriNumbers.numbers.map((num, idx) => {
              return (
                <View
                  key={idx}
                  className={
                    idx === 5 || idx === 6
                      ? "border-surfaces-brand-base border  p-2 px-3 "
                      : "border-basic-base border  p-2 px-3 "
                  }
                >
                  {idx === 5 || idx === 6 ? (
                    <Text className=" font-semibold text-lg text-surfaces-brand-base">
                      {num}
                    </Text>
                  ) : (
                    <Text className="text-basic-base font-semibold text-lg">
                      {num}
                    </Text>
                  )}
                </View>
              );
            })}
        </View>
      </View>
      <Divider />
      <View className="flex flex-col space-y-3 mb-4 items-center ">
        <View>
          <Text className="text-primary text-lg text-center">EURO JACKPOT</Text>
          <Text className="text-primary mb-2 text-center">Výherné čísla</Text>
        </View>
        <MyNumbers />
      </View>
    </View>
  );
};
