import React, { useEffect, useState, useRef } from "react";
import { Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { setWinningNumbers } from "../../store/features/numbers/winningNumbersSlice";
import { InputStyled } from "../InputStyled";
import { customFormatDate } from "../../helpers/customFormatDate";
import { fetchResult } from "../../helpers/fetchResults";

export const ResultNumbers = () => {
	const [vyzrebovane, setVyzrebovane] = useState([]);
	const [resDate, setResDate] = useState(null);
	const dispatch = useDispatch();
	const webViewRef = useRef(null);
	useEffect(() => {
		console.log("start");
		try {
			fetchResult()
				.then((e) => {
					//  const rootNode = DomSelector(e);
					// const rootNode = HTMLParser.parse(e).getElementById("results");
					// console.log(rootNode);
					// console.log(rootNode);
					console.log("end res ");
				})
				.catch((err) => console.log(err, "EER"));
			// setVyzrebovane(fetchres.resNum);
			// setResDate(fetchres.resDate);
			// dispatch(setWinningNumbers({ nums: fetchres.resNum, date: fetchres.resDate }));
		} catch (error) {
			console.log("e start");
		}
	}, []);
	return (
		<View className="flex flex-col space-y-3 mb-4 items-center ">
			<View className="p-2">
				<Text className="text-primary text-lg text-center">Vyžrebované čísla</Text>
				{!!resDate && <Text className="text-primary  text-center">{!!resDate && customFormatDate(resDate.slice(0, 12))}</Text>}
			</View>
			{vyzrebovane.length && (
				<View className="flex flex-row space-x-2 ">
					{vyzrebovane
						.slice(0, 5)
						.sort((a, b) => a - b)
						.map((e, idx) => {
							return (
								<View key={idx}>
									<InputStyled val={e} size={1} />
								</View>
							);
						})}
					{vyzrebovane
						.slice(5, 7)
						.sort((a, b) => a - b)
						.map((e, idx) => {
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
