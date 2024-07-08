import { View, Text, Modal, Pressable, TextInput } from "react-native";
import React, { useState } from "react";
import IconComponent from "../../IconComponent";
import CustomInput from "../../form/CustomInput";
import PushButtonNewTip from "./PushButtonNewTip";

const ModalCreate = ({ modalVisible, setModalVisible }) => {
  const [title, setTitle] = useState(null);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}
    >
      <Pressable
        onPress={() => setModalVisible(!modalVisible)}
        className="flex flex-row items-end justify-center shadow-lg absolute bottom-0 left-0 right-0 h-full z-0  "
      >
        <View className="flex flex-col  absolute bottom-0 left-0 right-0  bg-basic-base min-h-80 ">
          <View className="flex flex-col items-center gap-2  relative">
            <Pressable
              onPress={() => setModalVisible(!modalVisible)}
              className="p-2 absolute top-0 right-0"
            >
              <IconComponent name="faXmark" size={30} isSolid color="white" />
            </Pressable>
            <View className="w-1/2">
              <CustomInput
                name="tipTitle"
                label="Tip title"
                val={title}
                setVal={setTitle}
              />
            </View>
            <PushButtonNewTip setModalVisible={setModalVisible} value={title} />
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default ModalCreate;
