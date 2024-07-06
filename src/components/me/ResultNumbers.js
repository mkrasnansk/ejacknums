import React, { useEffect, useState, useRef } from "react";
import { Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { setWinningNumbers } from "../../store/features/numbers/winningNumbersSlice";
import { InputStyled } from "../InputStyled";
import { customFormatDate } from "../../helpers/customFormatDate";
import { fetchResult } from "../../helpers/fetchResults";

export const ResultNumbers = () => {
  const [vyzrebovane, setVyzrebovane] = useState([]);
  const [resDate, setResDate] = useState(null);
  const dispatch = useDispatch();
  const webViewRef = useRef(null);
  useEffect(() => {
    const fetchres = fetchResult()
      .then((e) => {
        console.log(e);
        setVyzrebovane(e.resNum.map((n) => Number(n)));
        setResDate(e.resDate);
        dispatch(setWinningNumbers({ nums: e.resNum, date: e.resDate }));
      })
      .catch((err) => console.log(err, "EER"));
  }, []);
  return (
    <View className="flex flex-col space-y-3 mb-4 mt-10 items-center ">
      <View className="p-2">
        <Text className="text-basic-base text-lg text-center">
          Vyžrebované čísla
        </Text>
      </View>
      {!!vyzrebovane.length && (
        <View className="flex flex-row gap-3 ">
          {vyzrebovane
            .slice(0, 5)
            .sort((a, b) => a - b)
            .map((e, idx) => {
              return (
                <View key={idx} className="border border-basic-base ">
                  <InputStyled val={e} size={1} />
                </View>
              );
            })}
          {vyzrebovane
            .slice(5, 7)
            .sort((a, b) => a - b)
            .map((e, idx) => {
              return (
                <View key={idx} className="border border-surfaces-brand-base ">
                  <InputStyled
                    val={e}
                    size={1}
                    textColor="text-surfaces-brand-base"
                  />
                </View>
              );
            })}
        </View>
      )}
    </View>
  );
};
