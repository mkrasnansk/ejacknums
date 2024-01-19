export const validateNumber150 = (number) => {
	const regex = /^(?:[1-9]|[1-4][0-9]|50)$/
	return regex.test(Number(number));
};
