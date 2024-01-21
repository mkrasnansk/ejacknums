import axios from "axios";
import DomSelector from "react-native-dom-parser";

export const fetchResult = async () => {
	const url = "https://www.tipos.sk/loterie/eurojackpot";
	const response = await axios(url);
	let html = JSON.stringify(response.data);
	html = JSON.parse(html);
	const rootNode = DomSelector(html);
	const resultsElement = rootNode.getElementById("results");
	const resultsdate = rootNode.getElementsByName("tiposDate");
	const resDate = resultsdate[0].attributes.value;
	const resNum = resultsElement.children.map((num) => num.attributes["data-value"]);
	return { resNum, resDate };
};
