import { Text, TextInput, View } from "react-native";

export const InputStyled = ({ val, style, setVal, size, type = null, attr = null, check = null }) => {
	const cls = " border-solid border-primary flex items-center justify-center ";

	const handleVal = (num) => setVal(num, attr, attr <= 5);
	const handleCheck = (num) => check(num, attr);

	return (
		<>
			{!type && (
				<View className={size === 1 ? "p-1 px-2 rounded  border" + cls : "p-3 px-4 rounded-lg  border-2" + cls}  style={{ ...style }}>
					<Text>{val}</Text>
				</View>
			)}
			{type === "number" && (
				<View  style={{ ...style }}>
					<TextInput
						keyboardType="numeric"
						onBlur={() => !!check && handleCheck(val)}
						className={size === 1 ? "p-1 px-2 rounded text-sm text-center border" + cls : "p-3 px-4 rounded-lg text-lg text-center  border-2" + cls}
						value={val}
						onChangeText={(text) => handleVal(text)}
					/>
				</View>
			)}
		</>
	);
};
