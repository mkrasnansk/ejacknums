import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const HistoriaTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="Historiaelop by" />
			<View className="flex-1 justify-center ">
				<Text>HistoriaTab</Text>
			</View>
		</View>
	);
};
export default HistoriaTab;
