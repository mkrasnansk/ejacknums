import { View, Text, TextInput } from "react-native";
import React, { useState } from "react";

const CustomInput = ({ name, val, setVal, label, type = "text" }) => {
  const [focus, setFocus] = useState(false);

  return (
    <View className=" flex flex-col gap-1">
      <Text className="text-basic-subdued">{label}</Text>
      <View className="bg-basic-subdued p-1 rounded w-full">
        <TextInput
          type={type}
          className="text-on-basic-blended"
          label={name}
          value={val}
          mode="outlined"
          onChangeText={(e) => setVal(e)}
          onFocus={() => setFocus(true)}
          onTextInput={() => setFocus(false)}
        />
      </View>
    </View>
  );
};

export default CustomInput;
