import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { saveHistoryNumber } from "../../store/features/numbers/historyNumbersSlice";
import { removeMemoriNumbers, setSaveMemoriNumbers } from "../../store/features/numbers/saveNumbersSlice";
import IconComponent from "../IconComponent";
import { InputStyled } from "../InputStyled";

export const LotteryContainer = () => {
	const [num1, setNum1] = useState();
	const [num2, setNum2] = useState();
	const [num3, setNum3] = useState();
	const [num4, setNum4] = useState();
	const [num5, setNum5] = useState();
	const [num21, setNum21] = useState();
	const [num22, setNum22] = useState();

	const dispatch = useDispatch();
	const memoriNumbers = useSelector((state) => state.saveNumbers);

	const [saveNumbers, setSaveNumbers] = useState(memoriNumbers.numbers);

	const ulozCisla = () => {
		if (!num1) return;
		let mainNums = [num1, num2, num3, num4, num5].sort((a, b) => a - b);
		let secondNums = [num21, num22].sort((a, b) => a - b);
		setSaveNumbers([...mainNums, ...secondNums]);
		dispatch(setSaveMemoriNumbers([...mainNums, ...secondNums]));
		dispatch(saveHistoryNumber({ nums: [...mainNums, ...secondNums] }));
	};
	const zmazatCisla = () => {
		setNum1(null);
		setNum2(null);
		setNum3(null);
		setNum4(null);
		setNum5(null);
		setNum21(null);
		setNum22(null);
		setSaveNumbers([]);
		dispatch(removeMemoriNumbers());
	};

	const dajCisla = () => {
		let pole1 = [];
		let pole2 = [];
		let nSet;
		let nSet2;
		let selectedArr = [];
		let selectedArr2 = [];
		for (let i = 1; i <= 50; i++) {
			let item = Math.ceil(Math.random() * 50);
			pole1.push(item);
		}
		for (let i = 1; i <= 12; i++) {
			let item = Math.ceil(Math.random() * 12);
			pole2.push(item);
		}
		nSet = new Set(pole1);
		nSet2 = new Set(pole2);

		function ratajCisloPole2(num) {
			let arr2 = [];
			let toto;
			for (let t of nSet2) {
				toto = Math.floor(Math.random() * nSet2.size);
				arr2.push(t);
			}
			if (selectedArr2.includes(arr2[toto])) {
				//console.log("bolo to to iste cislo");
				ratajCisloPole2(num);
			} else {
				selectedArr2.push(arr2[toto]);
				num(arr2[toto]);
			}
		}
		function ratajCislo(num) {
			let arr = [];
			let toto;
			for (let t of nSet) {
				toto = Math.floor(Math.random() * nSet.size);
				arr.push(t);
			}
			if (selectedArr.includes(arr[toto])) {
				//console.log("bolo to to iste cislo");
				ratajCislo(num);
			} else {
				selectedArr.push(arr[toto]);
				num(arr[toto]);
			}
		}
		ratajCislo(setNum1);
		ratajCislo(setNum2);
		ratajCislo(setNum3);
		ratajCislo(setNum4);
		ratajCislo(setNum5);
		ratajCisloPole2(setNum21);
		ratajCisloPole2(setNum22);
	};

	return (
		<View className="flex-1 justify-center items-center space-y-5">
			
			<View className="flex flex-col space-y-3 mb-4 ">
				<View>
					{!!saveNumbers.length && <Text className="text-primary text-lg text-center">Uložené čísla</Text>}
					{!!memoriNumbers.date && <Text className="text-primary text-center">{memoriNumbers.date}</Text>}
				</View>
				<View className="flex flex-row space-x-1 ">
					{saveNumbers.length &&
						saveNumbers.map((num, idx) => {
							return (
								<View key={idx} className={idx === 5 || idx === 6 ? "border-solid border-2  p-2 px-3 rounded-lg" : "border-solid border-2 border-primary p-2 px-3 rounded-lg"}>
									{idx === 5 || idx === 6 ? <Text className=" font-semibold text-lg">{num}</Text> : <Text className="text-primary font-semibold text-lg">{num}</Text>}
								</View>
							);
						})}
				</View>
			</View>


			<View className="flex flex-col space-y-3 mb-4 items-center ">
				<View>
					<Text className="text-primary text-lg text-center">EURO JACKPOT</Text>
					<Text className="text-primary  text-center">Výherné čísla</Text>
				</View>
				<View className="flex flex-row space-x-2 ">
					{[num1, num2, num3, num4, num5]
						.sort((a, b) => a - b)
						.map((e, idx) => {
							return (
								<View key={idx}>
									<InputStyled val={e} size={2} />
								</View>
							);
						})}
				</View>
				<View className="flex flex-row space-x-1">
					{[num21, num22]
						.sort((a, b) => a - b)
						.map((e, idx) => {
							return (
								<View key={idx}>
									<InputStyled val={e} size={2} />
								</View>
							);
						})}
				</View>
			</View>
			<View className="flex flex-row  items-center space-x-1 ">
				<TouchableOpacity className="p-4 bg-primary  rounded" onPress={dajCisla}>
					<Text className="text-active">{"Turbo algoritmus".toLocaleUpperCase()}</Text>
				</TouchableOpacity>
				<TouchableOpacity className="p-4 bg-primary  rounded" onPress={ulozCisla}>
					<Text className="text-active">{"Uložiť čísla".toLocaleUpperCase()}</Text>
				</TouchableOpacity>
				<TouchableOpacity className="p-4 bg-red  rounded" onPress={zmazatCisla}>
					<IconComponent name="faTrashCan" size={20} />
				</TouchableOpacity>
			</View>
		</View>
	);
};
