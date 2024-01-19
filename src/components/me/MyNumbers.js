import React from "react";
import { View, Text } from "react-native";
import { InputStyled } from "../InputStyled";

export const MyNumbers = () => {
	return (
		<View className="flex flex-row space-x-1 mb-4 items-center  ">
			<View>
				<InputStyled val={null} size={2} type={"number"} />
			</View>
			<View>
				<InputStyled val={null} size={2} type={"number"} />
			</View>
			<View>
				<InputStyled val={null} size={2} type={"number"} />
			</View>
			<View>
				<InputStyled val={null} size={2} type={"number"} />
			</View>
			<View>
				<InputStyled val={null} size={2} type={"number"} />
			</View>
		</View>
	);
};
