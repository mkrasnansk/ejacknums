import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import Divider from "../../Divider";
import IconComponent from "../../IconComponent";

const VoteItem = ({ data }) => {
  console.log(data);
  const [checked, setSelection] = useState(false);
  return (
    <View className="w-full">
      <View className="flex flex-row justify-between">
        <Text>{data.titleTip}</Text>
        <View className="flex flex-row gap-2">
          <Text>
            Actual {data.votes} {data.votes > 1 ? "votes" : "vote"}
          </Text>
          <View className="flex flex-row items-center gap-1">
            <Pressable onPress={() => setSelection(!checked)}>
              <View className="flex flex-row items-center gap-1">
                <View
                  style={[
                    styles.checkboxBase,
                    checked && styles.checkboxChecked,
                  ]}
                >
                  {checked && (
                    <IconComponent
                      name="faCheck"
                      color="white"
                      size={15}
                      isSolid
                    />
                  )}
                </View>
                <Text className="text-xs">vote</Text>
              </View>
            </Pressable>
            {/* <Checkbox
              style={styles.checkbox}
              value={isSelected}
              onValueChange={setSelection}
            />
            <Text className="text-xs">vote</Text> */}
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
  checkboxBase: {
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#5a6472",
    backgroundColor: "transparent",
  },
  checkboxChecked: {
    backgroundColor: "#5a6472",
  },
});
export default VoteItem;
