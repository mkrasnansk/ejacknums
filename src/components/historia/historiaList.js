import React, { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import IconComponent from "../IconComponent";
import { customFormatDate } from "../../helpers/customFormatDate";
import { InputStyled } from "../InputStyled";
import { useDispatch, useSelector } from "react-redux";
import { removeHistoryNumberById, updateHistoryNumberById } from "../../store/features/numbers/historyNumbersSlice";

export const HistoriaList = () => {
	const colors = useSelector((state) => state.themeColors);
	const listStored = useSelector((state) => state.historyNumbers);
	const dispatch = useDispatch();
	const [list, setList] = useState(listStored);

	useEffect(() => {
		setList(listStored);
	}, [listStored]);

	const zmazatCislo = (id) => {
        dispatch(removeHistoryNumberById(id))
	};
	const likeCislo = (id) => {
		list.map((e) => e.id === id && dispatch(updateHistoryNumberById({ ...e, like: !e.like })));
	};
	const checkCislo = (id) => {
		console.log(id);
	};
	return (
		<>
			{!!list && list.length ? (
				<View>
					<ScrollView className="my-4 divide-y">
						{list.map((item, idx) => {
							return (
								<View key={item.id} className="flex flex-row justify-between items-end mx-1  border-primary p-1 rounded mb-1">
									<View className="flex flex-row p-2">
										<TouchableOpacity className="mr-3" onPress={() => likeCislo(item.id)}>
											<IconComponent name="faGem" color={item.like ? colors.active : "#ccc"} size={20} />
										</TouchableOpacity>
										<TouchableOpacity onPress={() => checkCislo(item.id)}>
											<IconComponent name="faMoneyBill1" color={colors.primary} size={20} />
										</TouchableOpacity>
									</View>
									<View>
										<Text className="text-center mb-1">{item.date}</Text>
										<View className="flex flex-row space-x-1 justify-center">
											{item.nums.map((e, idx) => {
												return (
													<View key={idx}>
														<InputStyled val={e} size={1} />
													</View>
												);
											})}
										</View>
									</View>
									<TouchableOpacity className=" p-2" onPress={() => zmazatCislo(item.id)}>
										<IconComponent name="faTrashCan" size={20} color={colors.danger} />
									</TouchableOpacity>
								</View>
							);
						})}
					</ScrollView>
				</View>
			) : (
				<View className="flex-1 justify-center items-center ">
					<Text>HistoriaTab</Text>
				</View>
			)}
		</>
	);
};
