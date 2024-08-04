import { Text, TextInput, View } from "react-native";

export const InputStyled = ({
  val,
  style,
  setVal,
  size,
  type = null,
  attr = null,
  check = null,
  textColor = "text-basic-base",
}) => {
  const cls = " border-basic-base  flex items-center justify-center ";

  const handleVal = (num) => setVal(num, attr, attr <= 5);
  const handleCheck = (num) => check(num, attr);

  return (
    <>
      {!type && (
        <View
          className={size === 1 ? "p-1 px-2   " + cls : "p-3 px-4  " + cls}
          style={{ ...style }}
        >
          <Text className={textColor}>{val}</Text>
        </View>
      )}
      {type === "number" && (
        <View style={{ ...style }}>
          <TextInput
            keyboardType="numeric"
            onBlur={() => !!check && handleCheck(val)}
            className={
              size === 1
                ? "p-1 px-2  text-sm text-center border" + cls
                : "p-3 px-4  text-lg text-center  border" + cls
            }
            value={val}
            onChangeText={(text) => handleVal(text)}
          />
        </View>
      )}
    </>
  );
};
