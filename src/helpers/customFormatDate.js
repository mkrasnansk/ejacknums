export const customFormatDate = () => {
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

	const formattedDate = new Date().toLocaleString("sk-SK", options);
	return formattedDate;
};
