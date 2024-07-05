import { BarCodeScanner } from "expo-barcode-scanner";
import { Camera } from "expo-camera";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import IconComponent from "../IconComponent";

export const BarcodeScanner = () => {
	const colors = useSelector((state) => state.themeColors);
	const [power, setPower] = useState(false);
	const [permission, requestPermission] = Camera.useCameraPermissions();
	const [scan, setScan] = useState(true);
	const [scanData, setScanData] = useState(null);

	const [hasPermission, setHasPermission] = useState(null);
	const [scanned, setScanned] = useState(false);

	const handleBarCodeScanned = ({ type, data }) => {
		if (!data) return;
		setScanned(true);
		onBarcodeScanned(data);
	};

	useEffect(() => {
		setPower(false);
		const getBarCodeScannerPermissions = async () => {
			const { status } = await BarCodeScanner.requestPermissionsAsync();
			setHasPermission(status === "granted");
		};
		getBarCodeScannerPermissions();
	}, [permission]);

	const onBarcodeScanned = (result) => {
		setScan(true);
		setScanData(result);
	};

	const renderScanData = () => {
		return (
			<View className="flex-1">
				<View className="flex flex-col items-center">
					<View>
						<Text className="text-lg font-bold text-light">{scanData}</Text>
					</View>
					<View>
						<TouchableOpacity className="p-4 bg-primary  rounded" onPress={() => setScan(false)}>
							<IconComponent name="faCircleXmark" color={colors.active} size={20} />
						</TouchableOpacity>
					</View>
				</View>
			</View>
		);
	};

	return (
		<View className="flex-1 h-full w-full" style={{ backgroundColor: "black" }}>
			<View style={styles.container}>
				{scan ? (
					renderScanData(scanData)
				) : (
					<View className="flex-1 h-full w-full">
						{!!power && <BarCodeScanner onBarCodeScanned={scanned ? undefined : handleBarCodeScanned} className=" w-full h-full" />}
						<View className="absolute bottom-1/4 left-1/4 right-1/4 ">
							<View className="flex flex-col space-y-1 items-center">
								{power && (
									<View>
										<TouchableOpacity className="p-4 bg-primary  rounded" onPress={() => setScanned(false)}>
											<IconComponent name="faCircleDot" color={"#0bd018"} size={20} />
										</TouchableOpacity>
									</View>
								)}
								<View>
									<TouchableOpacity
										className="p-4 bg-primary  rounded"
										onPress={() => {
											setPower((c) => setPower(!c));
											setScanned(false);
										}}
									>
										<IconComponent isSolid name="faPowerOff" color={power ? "#0bd018" : "#d00b0b"} size={20} />
									</TouchableOpacity>
								</View>
							</View>
						</View>
					</View>
				)}
				{!permission?.granted && <Button title="request permission" onPress={requestPermission} />}
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
	},
	cameraPreview: {
		flex: 1,
	},
	Scanner: {
		width: "70%",
		height: "50%",
		backgroundColor: "black",
	},
});
