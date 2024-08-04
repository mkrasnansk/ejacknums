import { View, Text, Modal, Pressable, TextInput } from "react-native";
import React, { useState } from "react";
import IconComponent from "../../IconComponent";
import CustomInput from "../../form/CustomInput";
import PushButton from "../../PushButton";
import { supabase } from "../../../utils/supabase";
import uuid from "react-native-uuid";
import { useDispatch } from "react-redux";
import { duxAddNewVote } from "../../../store/features/tips/tipsSlice";

const addVoteToDb = async (rowid, values) => {
  const { data, error } = await supabase.rpc("tipAddVote", {
    mid: rowid,
    vote: values,
  });
  if (error) {
    console.error("Error fetching tipAddVote:", error.message);
    return;
  }
};

const ModalCreateVote = ({ id, modalVisible, setModalVisible }) => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAddNewVote = () => {
    setModalVisible(false);
    const data = {
      votes: 0,
      titletip: title + " ",
      id: uuid.v4(),
    };

    dispatch(duxAddNewVote({ id: id, vote: data }));
    addVoteToDb(id, data);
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
          <View className="flex flex-col items-center gap-2  relative">
            <Pressable
              onPress={() => setModalVisible(!modalVisible)}
              className="p-2 absolute top-0 right-0"
            >
              <IconComponent name="faXmark" size={30} isSolid color="white" />
            </Pressable>
            <View className="w-1/2">
              <CustomInput
                type="text"
                name="tipTitle"
                label="Tip title"
                val={title}
                setVal={setTitle}
              />
            </View>
            <PushButton cb={handleAddNewVote} label="Create new vote" />
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default ModalCreateVote;
