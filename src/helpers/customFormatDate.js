export const customFormatDate = (date = null) => {
	const options = {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric",
		hour12: false,
		weekday: "long", // zobrazí deň v týždni (napr. "pondelok")
	};

	const formattedDate = new Date(!!date && date).toLocaleString("sk-SK", options);
	return formattedDate;
};
