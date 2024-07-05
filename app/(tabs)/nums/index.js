import { View } from "react-native";
import { LotteryContainer } from "../../../src/components/me/LotteryContainer";
import { ResultNumbers } from "../../../src/components/me/ResultNumbers";
import { Header } from "../../../src/components/tabs/header";
import { MyNumbers } from "../../../src/components/me/MyNumbers";
import { ScrollView } from "react-native";

const NumsTab = () => {
	return (
		<View>
			<ScrollView>
				<View className="flex-1  justify-center items-center z-10 " style={{ backgroundColor: "transparent" }}>
					<Header name="EuroJackpot" />

					<ResultNumbers />
					<LotteryContainer />
				</View>
			</ScrollView>
		</View>
	);
};
export default NumsTab;
