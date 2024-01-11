import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import { LotteryContainer } from "../../../src/components/me/LotteryContainer";

const NumsTab = () => {
	return (
		<View className="flex-1 justify-center items-center z-10 " style={{ backgroundColor: "transparent" }}>
			<Header name="EuroJackpot" />
			<LotteryContainer />
		</View>
	);
};
export default NumsTab;
