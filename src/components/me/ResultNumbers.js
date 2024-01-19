import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { fetchResult } from "../../helpers/fetchResults";
import { InputStyled } from "../InputStyled";
export const ResultNumbers = () => {
	const [vyzrebovane, setVyzrebovane] = useState([]);
	const [resDate, setResDate] = useState(null);

	useEffect(() => {
		fetchResult().then((e) => {
			setVyzrebovane(e.resNum);
			setResDate(e.resDate);
		});
	}, []);
	return (
		<View className="flex flex-col space-y-3 mb-4 items-center ">
			<View className='p-2'>
				<Text className="text-primary text-lg text-center">Vyžrebované čísla</Text>
				{!!resDate && <Text className="text-primary  text-center">{resDate}</Text>}
			</View>
			{vyzrebovane.length && (
				<View className="flex flex-row space-x-2 ">
					{vyzrebovane.map((e, idx) => {
						return (
							<View key={idx}>
								<InputStyled val={e} size={1} />
							</View>
						);
					})}
				</View>
			)}
		</View>
	);
};
