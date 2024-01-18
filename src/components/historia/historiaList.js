import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import IconComponent from "../IconComponent";
import { customFormatDate } from "../../helpers/customFormatDate";
import { InputStyled } from "../InputStyled";
import { useSelector } from "react-redux";

const listDummy = [
	{ like: false, id: 131, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 141, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: true, id: 121, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: true, id: 132, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 142, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 122, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: true, id: 1321, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 1421, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 1221, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 13212, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 14212, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 12212, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 132121, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: true, id: 142121, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 122121, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 124212, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 123212, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 1342121, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 1425121, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
	{ like: false, id: 1221621, nums: [1, 2, 3, 4, 5, 6, 7], date: customFormatDate() },
];

export const HistoriaList = () => {
	const colors = useSelector((state) => state.themeColors);

	const [list, setList] = useState(listDummy);

	const zmazatCislo = (id) => {
		console.log(id);
	};
	const likeCislo = (id) => {
		setList((list) => list.map((e) => (e.id === id ? { ...e, like: !e.like } : e)));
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
								<View key={item.id} className="flex flex-row justify-between items-end mx-1  border-primary p-2 rounded mb-1">
									<View className="flex flex-row p-3">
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
									<TouchableOpacity className=" p-3" onPress={() => zmazatCislo(item.id)}>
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
