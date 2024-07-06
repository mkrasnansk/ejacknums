import moment from "moment";
import "moment/locale/sk";

export const customFormatDate = (date = null) => {
  const withDateOrWithout = !!date
    ? moment(date.replace(/[\s.]/g, ""), "DD/MM/YYYY").format(
        "dddd DD. MM. YYYY"
      )
    : moment(new Date()).format("dddd DD. MM. YYYY hh:mm");
  return withDateOrWithout;
};
export const customFormatDetailDate = (date = null) => {
  const destructDate = {
    dayText: moment(new Date()).format("dddd"),
    day: moment(new Date()).format("DD"),
    month: moment(new Date()).format("MM"),
    year: moment(new Date()).format("YYYY"),
    time: moment(new Date()).format("hh:mm"),
  };
  return destructDate;
};
