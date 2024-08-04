import { ScrollView, View } from "react-native";
import { LotteryContainer } from "../../../components/me/LotteryContainer";
import { ResultNumbers } from "../../../components/me/ResultNumbers";
import { Header } from "../../../components/tabs/header";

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
