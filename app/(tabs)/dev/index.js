import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import DxTips from "../../../src/components/Tips/DxTips";
import * as Device from "expo-device";
import { useEffect, useState } from "react";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import * as Application from "expo-application";
import { supabase } from "../../../src/utils/supabase";
import { initUserDb } from "../../../src/store/features/user/userSlice";
import { useDispatch, useSelector } from "react-redux";
import ModalCreateUser from "../../../src/components/Tips/create/ModalCreateUser";

const DevTab = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const user = useSelector((state) => state.user.data);
  console.log(user, "useruseruseruser SELECTOR");
  const dispatch = useDispatch();
  useEffect(() => {
    if (!user) {
      setModalVisible(true);
    }
  }, []);

  return (
    <View className="flex-1 justify-center items-center ">
      <Header name="Actual Tips" />
      <View className="flex-1 w-full items-center  justify-center ">
        <ModalCreateUser
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
        />
        {!!user && <DxTips user={user} />}
      </View>
    </View>
  );
};
export default DevTab;
