import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import { validateNumber112, validateNumber150 } from "../../helpers/regexes";
import { saveHistoryNumber } from "../../store/features/numbers/historyNumbersSlice";
import {
  removeMemoriNumbers,
  setSaveMemoriNumbers,
} from "../../store/features/numbers/saveNumbersSlice";
import IconComponent from "../IconComponent";
import { InputStyled } from "../InputStyled";
import Divider from "../Divider";

export const MyNumbers = () => {
  const dispatch = useDispatch();

  const [num1, setNum1] = useState();
  const [num2, setNum2] = useState();
  const [num3, setNum3] = useState();
  const [num4, setNum4] = useState();
  const [num5, setNum5] = useState();
  const [num21, setNum21] = useState();
  const [num22, setNum22] = useState();

  useEffect(() => {}, [num1]);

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
        num(String(arr2[toto]));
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
        num(String(arr[toto]));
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
  const zmazatCisla = () => {
    setNum1("");
    setNum2("");
    setNum3("");
    setNum4("");
    setNum5("");
    setNum21("");
    setNum22("");
    dispatch(removeMemoriNumbers());
  };
  const ulozCisla = () => {
    if (!num1 || !num2 || !num3 || !num4 || !num5 || !num21 || !num22) return;
    let mainNums = [num1, num2, num3, num4, num5].sort((a, b) => a - b);
    let secondNums = [num21, num22].sort((a, b) => a - b);
    dispatch(setSaveMemoriNumbers([...mainNums, ...secondNums]));
    dispatch(saveHistoryNumber({ nums: [...mainNums, ...secondNums] }));
  };

  const handleCheckMatch = (num, attr) => {
    let has;
    switch (attr) {
      case 1:
        has = [num2, num3, num4, num5].includes(num);
        if (!has) return;
        setNum1("");
        break;
      case 2:
        has = [num1, num3, num4, num5].includes(num);
        if (!has) return;
        setNum2("");
        break;
      case 3:
        has = [num1, num2, num4, num5].includes(num);
        if (!has) return;
        setNum3("");
        break;
      case 4:
        has = [num1, num2, num3, num5].includes(num);
        if (!has) return;
        setNum4("");
        break;
      case 5:
        has = [num1, num2, num3, num4].includes(num);
        if (!has) return;
        setNum5("");
        break;
      case 21:
        if (num21 !== num22) return;
        setNum21("");
        break;
      case 22:
        if (num21 !== num22) return;
        setNum22("");
        break;
    }
  };

  const handleVal = (num, attr, main) => {
    const okVal =
      num === ""
        ? true
        : main
        ? validateNumber150(Number(num))
        : validateNumber112(Number(num));

    if (!okVal) return;

    switch (attr) {
      case 1:
        setNum1(num);
        break;
      case 2:
        setNum2(num);
        break;
      case 3:
        setNum3(num);
        break;
      case 4:
        setNum4(num);
        break;
      case 5:
        setNum5(num);
        break;
      case 21:
        setNum21(num);
        break;
      case 22:
        setNum22(num);
        break;
    }
  };

  return (
    <>
      <View className="flex flex-col gap-1 mb-4 items-center ">
        <View className="flex flex-row gap-1 items-end  ">
          <View>
            <InputStyled
              val={num1}
              setVal={handleVal}
              check={handleCheckMatch}
              size={2}
              type={"number"}
              attr={1}
            />
          </View>
          <View>
            <InputStyled
              val={num2}
              setVal={handleVal}
              check={handleCheckMatch}
              size={2}
              type={"number"}
              attr={2}
            />
          </View>
          <View>
            <InputStyled
              val={num3}
              setVal={handleVal}
              check={handleCheckMatch}
              size={2}
              type={"number"}
              attr={3}
            />
          </View>
          <View>
            <InputStyled
              val={num4}
              setVal={handleVal}
              check={handleCheckMatch}
              size={2}
              type={"number"}
              attr={4}
            />
          </View>
          <View>
            <InputStyled
              val={num5}
              setVal={handleVal}
              check={handleCheckMatch}
              size={2}
              type={"number"}
              attr={5}
            />
          </View>
        </View>
        <View className="flex flex-row gap-1 mb-4 items-center  ">
          <View>
            <InputStyled
              val={num21}
              setVal={handleVal}
              check={handleCheckMatch}
              size={2}
              type={"number"}
              attr={21}
            />
          </View>
          <View>
            <InputStyled
              val={num22}
              setVal={handleVal}
              check={handleCheckMatch}
              size={2}
              type={"number"}
              attr={22}
            />
          </View>
        </View>
      </View>
      <Divider />
      <View className="flex flex-col gap-1 justify-center items-center  ">
        <TouchableOpacity onPress={dajCisla}>
          <View className="p-4 bg-basic-base  ">
            <Text className="text-texts-on-brand-base">
              {"Turbo algoritmus".toLocaleUpperCase()}
            </Text>
          </View>
        </TouchableOpacity>
        <View className="flex flex-row items-center gap-1">
          <TouchableOpacity onPress={ulozCisla}>
            <View className="p-4 bg-basic-base  ">
              <Text className="text-texts-on-brand-base">
                {"Uložiť čísla".toLocaleUpperCase()}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={zmazatCisla}>
            <View className="p-4 border border-texts-critical-base  ">
              <IconComponent color="#6b061e" name="faTrashCan" size={16} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};
