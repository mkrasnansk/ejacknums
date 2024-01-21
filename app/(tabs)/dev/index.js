import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import { BarcodeScanner } from "../../../src/components/me/BarcodeScanner";
const DevTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="Develop by" />
			<View className="flex-1 w-full  justify-center ">
				<BarcodeScanner />
			</View>
		</View>
	);
};
export default DevTab;
