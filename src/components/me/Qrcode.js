import React from "react";
import { View, useWindowDimensions } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { useSelector } from "react-redux";
export const Qrcode = () => {
	const dimensions = useWindowDimensions();
	const qrCodeSize = dimensions.height < 700 ? 130 : 180;
	const memoriNumbers = useSelector((state) => state.saveNumbers.numbers);

	return (
		<View  className="p-4" >
			{memoriNumbers && <QRCode value={`https://www.google.sk?ej=${memoriNumbers}`} ecl="H" size={qrCodeSize}  style={{ fontSize: 32, lineHeight: 40, textTransform: "uppercase" }} />}
		</View>
	);
};
