import { useState, useEffect } from "react";
import { Button, View, StyleSheet } from "react-native";
import { BarCodeScanningResult, Camera, FlashMode } from "expo-camera";

export const BarcodeScanner = () => {
	const [focusDepth, setFocusDepth] = useState(0);
	const [permission, requestPermission] = Camera.useCameraPermissions();
	const [camera2ApiEnabled, setCamera2ApiEnabled] = useState(true);

	useEffect(() => {
		if (!permission?.granted) {
			requestPermission();
		}
	}, [permission]);

	const onBarcodeScanned = (result) => {
		alert(`Scannned ${result.data}`);
	};

	return (
        <View className='flex-1 h-full w-full' >
		<View style={styles.container}>
			<Camera
				style={styles.cameraPreview}
				ratio={"4:3"}
				barCodeScannerSettings={{
					barCodeTypes: ["qr", "code-128", "org.iso.QRCode", "org.iso.Code128"],
				}}
				onBarCodeScanned={onBarcodeScanned}
				useCamera2Api={camera2ApiEnabled}
				{...(camera2ApiEnabled ? { focusDepth, autoFocus: false } : {})}
			>
			</Camera>
			{<Button title={`Camera2Api ${camera2ApiEnabled ? "Enabled" : "Disabled"}`} onPress={() => setCamera2ApiEnabled((prevState) => !prevState)} />}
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
	slider: {
		position: "absolute",
		height: 70,
		top: "30%",
		width: "60%",
		right: "-20%",
	},
	thumb: {
		width: 30,
		height: 30,
		borderRadius: 30,
		backgroundColor: "blue",
		borderWidth: 2,
		borderColor: "#fff",
	},
});
