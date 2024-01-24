import { useState, useEffect } from "react";
import { Button, View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { BarCodeScanningResult, Camera, CameraType, FlashMode } from "expo-camera";
import IconComponent from "../IconComponent";
import { useSelector } from "react-redux";

export const BarcodeScanner = () => {
	const colors = useSelector(state=> state.themeColors)
	const [power, setPower] = useState(false);
	const [focusDepth, setFocusDepth] = useState(0);
	const [permission, requestPermission] = Camera.useCameraPermissions();
	const [camera2ApiEnabled, setCamera2ApiEnabled] = useState(true);
	const [scan, setScan] = useState(false);
	const [scanData, setScanData] = useState(null);
	const [camera, setCamera] = useState({
		hasCameraPermission: null,
		type: Camera.Constants.Type.back,
	});
	useEffect(() => {
		setPower(false);
		if (!permission || !permission?.granted) {
			requestPermission();
		} else {
			setCamera((prevState) => ({ ...prevState, hasCameraPermission: permission?.granted }));
		}
	}, [permission]);

	const onBarcodeScanned = (result) => {
		setScan(true);
		setScanData(result.data);
	};

	const renderScanData = () => {
		return (
			<View className="flex-1">
				<View className="flex flex-col items-center">
					<View>
						<Text className="text-lg font-bold">{scanData}</Text>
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
		<View className="flex-1 h-full w-full  bg-secondary">
			<View style={styles.container}>
				{scan ? (
					renderScanData(scanData)
				) : (
					<View className="flex-1">
						{!!power && (
							<Camera
								onCameraError={(e) => console.log("ERR camera", e)}
								onCameraReady={(e) => console.log("ready", e)}
								type={Camera.Constants.Type.back}
								className='flex-1'
								ratio={"4:3"}
								barCodeScannerSettings={{
									barCodeTypes: ["qr", "code-128", "org.iso.QRCode", "org.iso.Code128"],
								}}
								onBarCodeScanned={onBarcodeScanned}
								useCamera2Api={camera2ApiEnabled}
								{...(camera2ApiEnabled ? { focusDepth, autoFocus: "on" } : { focusDepth })}
							></Camera>
						)}
						<View className="absolute bottom-1/4 left-1/4 right-1/4 ">
							<View className="flex flex-col space-y-1 items-center">
								<View>
									<TouchableOpacity className="p-4 bg-primary  rounded" onPress={() => setCamera2ApiEnabled((prevState) => !prevState)}>
										<Text className="text-active text-center">Camera2Api {(camera2ApiEnabled ? "Enabled" : "Disabled").toLocaleUpperCase()}</Text>
									</TouchableOpacity>
								</View>
								<View>
									<TouchableOpacity
										className="p-4 bg-primary  rounded"
										onPress={() => {
											setCamera({
												type: Camera.Constants.Type.back,
											});
											setPower((c) => setPower(!c));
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
	

});
