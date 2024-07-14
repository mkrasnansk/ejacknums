import { View, Text, Modal, Pressable, TextInput } from "react-native";
import React, { useState } from "react";
import IconComponent from "../../IconComponent";
import CustomInput from "../../form/CustomInput";
import PushButton from "../../PushButton";
import { supabase } from "../../../utils/supabase";
import { useDispatch } from "react-redux";
import * as Application from "expo-application";
import { initUserDb } from "../../../store/features/user/userSlice";

const storeDb = async (deviceId, name) => {
  const { data, error } = await supabase.rpc("userAdd", {
    did: deviceId,
    username: name,
  });
  if (error) {
    console.error("Error fetching userAdd:", error.message);
    return;
  }
};

const ModalCreateUser = ({ modalVisible, setModalVisible }) => {
  const [username, setUsername] = useState(null);
  const dispatch = useDispatch();
  const handleAddUser = () => {
    const did = Application.getAndroidId();
    dispatch(initUserDb({ deviceid: did, name: username }));
    storeDb(did, username);
    setModalVisible(false);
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
                name="name"
                label="User name"
                val={username}
                setVal={setUsername}
              />
            </View>
            <PushButton
              label="Create my user"
              setModalVisible={setModalVisible}
              cb={handleAddUser}
            />
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default ModalCreateUser;
