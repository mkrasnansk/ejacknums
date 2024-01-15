import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import { LotteryContainer } from "../../../src/components/me/LotteryContainer";
import { Qrcode } from "../../../src/components/me/Qrcode";

const NumsTab = () => {
	return (
		<View className="flex-1 justify-center items-center z-10 " style={{ backgroundColor: "transparent" }}>
			<Header name="EuroJackpot" />
			<Qrcode />
			<LotteryContainer />
		</View>
	);
};
export default NumsTab;
