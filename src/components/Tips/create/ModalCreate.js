import { View, Text, Modal, Pressable, TextInput } from "react-native";
import React, { useState } from "react";
import IconComponent from "../../IconComponent";
import CustomInput from "../../form/CustomInput";
import PushButton from "../../PushButton";
import { supabase } from "../../../utils/supabase";
import { useDispatch } from "react-redux";
import { duxCreateNewTip } from "../../../store/features/tips/tipsSlice";
import uuid from "react-native-uuid";

const storeDb = async (id, val, desc) => {
  const { data, error } = await supabase.rpc("tipAdd", {
    mid: id,
    titletip: val,
    desctext: desc,
  });
  if (error) {
    console.error("Error fetching todos:", error.message);
    return;
  }
};

const ModalCreate = ({ modalVisible, setModalVisible }) => {
  const [title, setTitle] = useState(null);
  const [description, setDescription] = useState(null);
  const dispatch = useDispatch();
  const handleAddTip = () => {
    const id = uuid.v4();

    setModalVisible(false);
    dispatch(duxCreateNewTip({ id, title, description }));
    storeDb(id, title, description);
  };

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
          <View className="mt-5 flex flex-col items-center gap-2  relative">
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
            <View className="w-1/2">
              <CustomInput
                name="tipDescription"
                label="Tip description"
                val={description}
                setVal={setDescription}
              />
            </View>
            <PushButton setModalVisible={setModalVisible} cb={handleAddTip} />
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default ModalCreate;
