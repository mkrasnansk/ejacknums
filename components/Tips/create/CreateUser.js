import { View, Text } from "react-native";
import React, { useState } from "react";
import CustomInput from "../../form/CustomInput";
import PushButton from "../../PushButton";
import { useDispatch } from "react-redux";
import * as Application from "expo-application";
import { initUserDb } from "../../../store/features/user/userSlice";
import { supabase } from "../../../utils/supabase";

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

const CreateUser = () => {
  const [username, setUsername] = useState(null);
  const dispatch = useDispatch();

  const handleAddUser = () => {
    const did = Application.getAndroidId();
    dispatch(initUserDb({ deviceid: did, name: username }));
    storeDb(did, username);
  };

  return (
    <View className="flex-1 w-full h-full p-2 items-center justify-center gap-2 relative ">
      <Text className="text-basic-subdued">
        id: {Application.getAndroidId()}
      </Text>
      <View className="w-1/2">
        <CustomInput
          name="name"
          label="User name"
          val={username}
          setVal={setUsername}
          inputClases="text-basic-base"
          inputWraperClases="border border-basic-subdued bg-backgrounds-primary  rounded-md "
        />
      </View>
      <PushButton label="Create my user" cb={handleAddUser} />
    </View>
  );
};

export default CreateUser;
