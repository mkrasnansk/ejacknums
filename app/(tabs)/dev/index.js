import { View } from "react-native";
import { useSelector } from "react-redux";
import { Header } from "../../../src/components/tabs/header";
import CreateUser from "../../../src/components/Tips/create/CreateUser";
import DxTips from "../../../src/components/Tips/DxTips";

const DevTab = () => {
  const user = useSelector((state) => state.user.data);

  return (
    <View className="flex-1 justify-center items-center ">
      <Header name="Actual Tips" />
      <View className="flex-1 w-full items-center  justify-center ">
        {!!user ? <DxTips user={user} /> : <CreateUser/>}
      </View>
    </View>
  );
};
export default DevTab;
