import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const DevTab = () => {
  return (
    <View className="flex-1 justify-center items-center ">
      <Header name="Actual Tips" />
      <View className="flex-1 w-full items-center  justify-center ">
        <Text className="text-2xl uppercase font-light">comming soon</Text>
      </View>
    </View>
  );
};
export default DevTab;
