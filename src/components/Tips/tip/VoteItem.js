import { View, Text, StyleSheet } from "react-native";
import React, { useState } from "react";
import Divider from "../../Divider";
import Checkbox from "expo-checkbox";
const VoteItem = ({ data }) => {
  console.log(data);
  const [isSelected, setSelection] = useState(false);
  return (
    <View className="w-full">
      <View className="flex flex-row justify-between">
        <Text>{data.titleTip}</Text>
        <View className="flex flex-row gap-2">
          <Text>
            Actual {data.votes} {data.votes > 1 ? "votes" : "vote"}
          </Text>
          <View className="flex flex-row items-center gap-1">
            <Checkbox
              style={styles.checkbox}
              value={isSelected}
              onValueChange={setSelection}
            />
            <Text className="text-xs">vote</Text>
          </View>
        </View>
      </View>
      <Divider gap={1} fullWidth={true} />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  checkbox: {
    alignSelf: "center",
  },
});
export default VoteItem;
