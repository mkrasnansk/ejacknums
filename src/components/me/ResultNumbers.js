import React, { useEffect, useState, useRef } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import { setWinningNumbers } from "../../store/features/numbers/winningNumbersSlice";
import { InputStyled } from "../InputStyled";
import { customFormatDate } from "../../helpers/customFormatDate";
import { fetchResult } from "../../helpers/fetchResults";
import IconComponent from "../IconComponent";

export const ResultNumbers = () => {
  const [vyzrebovane, setVyzrebovane] = useState([]);
  const [resDate, setResDate] = useState(null);
  const dispatch = useDispatch();
  const webViewRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleGetResNum = () => {
    setLoading(true);
    const fetchres = fetchResult()
      .then((e) => {
        console.log(e);
        setVyzrebovane(e.resNum.map((n) => Number(n)));
        setResDate(e.resDate);
        dispatch(setWinningNumbers({ nums: e.resNum, date: e.resDate }));
        setLoading(false);
      })
      .catch((err) => console.log(err, "EER"));
  };

  useEffect(() => {
    handleGetResNum();
  }, []);
  return (
    <View className="flex flex-col space-y-3 mb-4 gap-3 mt-10 items-center ">
      <View className="p-2">
        <Text className="text-basic-base text-lg text-center">
          Vyžrebované čísla
        </Text>
        {loading ? (
          <ActivityIndicator className="text-basic-base" />
        ) : (
          !!resDate && (
            <Text className="text-basic-base text-base text-center font-light">
              {customFormatDate(resDate)}
            </Text>
          )
        )}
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
      <View>
        <TouchableOpacity onPress={handleGetResNum}>
          <View className="p-2 border border-basic-base  ">
            <IconComponent
              color="#5a6472"
              name="faArrowsRotate"
              isSolid
              size={16}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
