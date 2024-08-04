import axios from "axios";
import DomSelector from "react-native-dom-parser";
import { parse } from "node-html-parser";

export const fetchResult = async () => {
	try {
		const url = "https://www.tipos.sk/loterie/eurojackpot";
		const response = await axios(url);
		let html = parse(response.data, {
			lowerCaseTagName: false,
			comment: false,
			voidTag: {
				tags: ["ul", "li"],
				closingSlash: true,
			},
			blockTextElements: {
				script: false,
				noscript: true,
				style: false,
				pre: true,
			},
		});
		let resDate = html.querySelector("[name=tiposDate]")._attrs.value;
		const resNum = html.querySelectorAll("[data-value]").map((num) => num.attributes["data-value"]);
		resDate = resDate.slice(0, resDate.indexOf(","));
		return { resNum, resDate };
	} catch (error) {
		console.log(error, "CATCH");
	}
};
