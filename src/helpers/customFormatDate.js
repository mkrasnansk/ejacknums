import moment from "moment";
import "moment/locale/sk";

export const customFormatDate = (date = null) => {
	const withDateOrWithout = !!date ? moment(date.replace(/[\s.]/g, ""), "DD/MM/YYYY").format("dddd DD. MM. YYYY") : moment(new Date()).format("dddd DD. MM. YYYY hh:mm");
	return withDateOrWithout;
};
