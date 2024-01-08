import React from "react";
import { Text, View } from "react-native";
import { LoteryContainer } from "./LoteryContainer";

export const MeContainer = () => {
	return (
		<View className="flex-1 justify-center items-center w-full">
			<LoteryContainer />
		</View>
	);
};
