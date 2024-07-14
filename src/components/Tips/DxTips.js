import { View, Text, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import Tip from "./tip/Tip";
import { useSelector } from "react-redux";
import AddButton from "./create/AddButton";
import ModalCreate from "./create/ModalCreate";

const DxTips = ({ user }) => {
  const dataTips = useSelector((state) => state.tips.data);
  const [modalVisible, setModalVisible] = useState(false);
  useEffect(() => {}, [user]);

  return (
    <View className="flex-1 w-full h-full p-2 gap-2 relative">
      <Text className="text-center">
        Ahoj {`${user.name}`.toLocaleUpperCase().trim()}, tu su aktualne tipy.
      </Text>

      {dataTips.map((item, index) => {
        return <Tip tip={item} key={index} />;
      })}

      <AddButton openForm={setModalVisible} />
      <ModalCreate
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
    </View>
  );
};

export default DxTips;
