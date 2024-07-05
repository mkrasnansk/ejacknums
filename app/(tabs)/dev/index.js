import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const DevTab = () => {
  return (
    <View className="flex-1 justify-center items-center">
      <Header name="Develop by" />
      <View className="flex-1 w-full  justify-center ">
        <Text>comming soon</Text>
      </View>
    </View>
  );
};
export default DevTab;
