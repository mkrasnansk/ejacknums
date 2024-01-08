import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const InputStyled = ({ val }) => {
	return (
		<View className="p-4 px-5 rounded-lg  border-solid border-2 border-primary flex items-center justify-center">
			<Text className='text-background' >{val}</Text>
		</View>
	);
};

export const LoteryContainer = () => {
	const [num1, setNum1] = useState();
	const [num2, setNum2] = useState();
	const [num3, setNum3] = useState();
	const [num4, setNum4] = useState();
	const [num5, setNum5] = useState();
	const [num21, setNum21] = useState();
	const [num22, setNum22] = useState();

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
				console.log("bolo to to iste cislo");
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
				console.log("bolo to to iste cislo");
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
			<View className="flex flex-row space-x-1 ">
				<Text className="text-background">EURO JACKPOT</Text>
			</View>
			<View className="flex flex-row space-x-2 ">
				<View>
					<InputStyled val={num1} />
				</View>
				<View>
					<InputStyled val={num2} />
				</View>
				<View>
					<InputStyled val={num3} />
				</View>
				<View>
					<InputStyled val={num4} />
				</View>
				<View>
					<InputStyled val={num5} />
				</View>
			</View>
			<View className="flex flex-row space-x-1">
				<View>
					<InputStyled val={num21} />
				</View>
				<View>
					<InputStyled val={num22} />
				</View>
			</View>
			<View className="flex flex-row space-x-1 ">
				<TouchableOpacity className="p-4 bg-primary  rounded" onPress={dajCisla}>
					<Text className="text-light">Navrh Cisel</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
};
