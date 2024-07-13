import { View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import DxTips from "../../../src/components/Tips/DxTips";
import RNUserIdentity from "react-native-user-identity";
import { useEffect } from "react";
const identity = async () => {
  const data = await RNUserIdentity.getUserId();
  return data;
};
const DevTab = () => {
  useEffect(() => {
    identity();
    console.log(identity, "identity");
  }, []);

  return (
    <View className="flex-1 justify-center items-center ">
      <Header name="Actual Tips" />
      <View className="flex-1 w-full items-center  justify-center ">
        <DxTips />
      </View>
    </View>
  );
};
export default DevTab;
