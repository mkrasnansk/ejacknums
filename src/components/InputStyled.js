import { TextInput } from "react-native";
import { Text, View } from "react-native";
import { validateNumber150 } from "../helpers/regexes";
import { useState } from "react";

export const InputStyled = ({ val, size, type }) => {
	const cls = " border-solid border-primary flex items-center justify-center ";

	const [inputValues, setInputValues] = useState();

	const handleVal = (num) => {
		const okVal = validateNumber150(Number(num));
		if (num === "") setInputValues();
		if (!okVal) return;
		setInputValues(num);
	};

	return (
		<>
			{!type && (
				<View className={size === 1 ? "p-1 px-2 rounded  border" + cls : "p-4 px-5 rounded-lg  border-2" + cls}>
					<Text className="text-background">{val}</Text>
				</View>
			)}
			{type === "number" && (
				<View>
					<TextInput keyboardType="numeric" className={size === 1 ? "p-1 px-2 rounded  border" + cls : "p-4 px-5 rounded-lg  border-2" + cls} value={inputValues} onChangeText={(text) => handleVal(text)} />
				</View>
			)}
		</>
	);
};
