import React, { useEffect, useState } from "react";
import { Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { removeHistoryNumberById, updateHistoryNumberById } from "../../store/features/numbers/historyNumbersSlice";
import IconComponent from "../IconComponent";
import { InputStyled } from "../InputStyled";
import { customFormatDate } from "../../helpers/customFormatDate";

export const HistoriaList = () => {
	const colors = useSelector((state) => state.themeColors);
	const listStored = useSelector((state) => state.historyNumbers);
	const winningMemo = useSelector((state) => state.winningNumbers);
	const dispatch = useDispatch();
	const [list, setList] = useState(listStored);
	const [modalVisible, setModalVisible] = useState(false);
	const [modalData, setModalData] = useState({ numbers: [] });

	useEffect(() => {
		setList(listStored);
	}, [listStored]);

	const zmazatCislo = (id) => {
		dispatch(removeHistoryNumberById(id));
	};
	const likeCislo = (id) => {
		list.map((e) => e.id === id && dispatch(updateHistoryNumberById({ ...e, like: !e.like })));
	};
	const checkCislo = (nums) => {
		const winningMain = winningMemo.numbers.slice(0, 5).sort((a,b)=>a-b);
		const winningSecond = winningMemo.numbers.slice(5, 7).sort((a,b)=>a-b);
		const tipNumsMain = nums.slice(0, 5);
		const tipNumsSecond = nums.slice(5, 7);
		const checkMain = winningMain.map((e) => {
			return tipNumsMain.includes(e) ? e : null;
		});
		const checkSecond = winningSecond.map((e) => {
			return tipNumsSecond.includes(e) ? e : null;
		});
		setModalData({ numbers: [...checkMain, ...checkSecond] });
		setModalVisible(true);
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
											<IconComponent name="faGem" color={item.like ? colors.primary : "#ccc"} size={20} />
										</TouchableOpacity>
										<TouchableOpacity onPress={() => checkCislo(item.nums)}>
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
					<Modal
						animationType="slide"
						transparent={true}
						visible={modalVisible}
						onRequestClose={() => {
							Alert.alert("Modal has been closed.");
							setModalVisible(!modalVisible);
						}}
					>
						<Pressable className="flex flex-col h-full " onPress={() => setModalVisible(!modalVisible)}>
							<View className="flex flex-row items-end justify-center shadow-lg absolute bottom-0 left-0 right-0  bg-primary ">
								<View className="flex flex-col bg-background p-5 rounded-xl">
									<Text className="text-lg text-light text-center">Vyžrebované čísla</Text>
									<Text className=" text-center text-light">{customFormatDate(winningMemo.date)}</Text>
									<View className="flex flex-row space-x-2 space-y-1  items-end mb-4  ">
										{winningMemo.numbers.slice(0,5).sort((a,b)=>a-b).map((e, idx) => {
											return (
												<View key={idx}>
													<InputStyled style={{ backgroundColor: colors.light }} val={!!e ? e : "-"} size={1} />
												</View>
											);
										})}
										{winningMemo.numbers.slice(5,7).sort((a,b)=>a-b).map((e, idx) => {
											return (
												<View key={idx}>
													<InputStyled style={{ backgroundColor: colors.light }} val={!!e ? e : "-"} size={1} />
												</View>
											);
										})}
									</View>
									<Text className="text-lg text-center text-light">Uhádol si tieto čísla</Text>
									<View className="flex flex-row space-x-2 space-y-1 justify-between items-end">
										{modalData.numbers.map((e, idx) => {
											return (
												<View key={idx}>
													<InputStyled style={{ backgroundColor: colors.light, color: "red" }} val={!!e ? e : "---"} size={1} />
												</View>
											);
										})}
									</View>
								</View>
							</View>
						</Pressable>
					</Modal>
				</View>
			) : (
				<View className="flex-1 justify-center items-center ">
					<Text>HistoriaTab</Text>
				</View>
			)}
		</>
	);
};
