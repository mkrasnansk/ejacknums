import { Text, View } from "react-native";

export const InputStyled = ({ val, size }) => {
	const cls = " border-solid border-primary flex items-center justify-center ";

	return (
		<View className={size === 1 ? "p-1 px-2 rounded  border" + cls : "p-4 px-5 rounded-lg  border-2" + cls}>
			<Text className="text-background">{val}</Text>
		</View>
	);
};
