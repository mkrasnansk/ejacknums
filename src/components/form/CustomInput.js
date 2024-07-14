import { View, Text, TextInput } from "react-native";
import React, { useState } from "react";
import { cn } from "../../helpers/utils";

const CustomInput = ({
  name,
  val,
  setVal,
  label,
  type = "text",
  inputClases,
  inputWraperClases
}) => {
  const [focus, setFocus] = useState(false);

  return (
    <View className=" flex flex-col gap-1">
      <Text className="text-basic-subdued">{label}</Text>
      <View
        className={cn("bg-basic-subdued p-1 rounded w-full", inputWraperClases)}
      >
        <TextInput
          type={type}
          className={cn("text-on-basic-blended", inputClases)}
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
