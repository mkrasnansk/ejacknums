export const validateNumber150 = (number) => {
	const regex = /^(?:[1-9]|[1-4][0-9]|50)$/;
	return regex.test(Number(number));
};
export const validateNumber112 = (number) => {
	const regex = /^([2-9]|1[0-2]?)$/;
	return regex.test(Number(number));
};
