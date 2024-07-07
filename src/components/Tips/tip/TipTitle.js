import { View, Text, TouchableHighlight } from "react-native";
import React from "react";
import IconComponent from "../../IconComponent";

const TipTitle = ({ title, open, setOpen }) => {

  return (
    <TouchableHighlight
      onPress={() => setOpen(!open)}
      underlayColor="#f6f9fe"
      className="rounded"
    >
      <View className="flex flex-row justify-between items-center  p-2">
        <View>
          <Text className="text-xl uppercase ">{title}</Text>
        </View>
        <View>
          <IconComponent
            name={open ? "faAngleDown" : "faAngleLeft"}
            size={18}
            isSolid
          />
        </View>
      </View>
    </TouchableHighlight>
  );
};

export default TipTitle;
