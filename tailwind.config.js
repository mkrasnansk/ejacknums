/** @type {import('tailwindcss').Config} */

module.exports = {
	content: ["./app/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}", "./src/components/**/*.{js,jsx,ts,tsx}"],
	theme: {
		extend: {},
		colors: {
			primary: "#265b97",
			secondary: "#8cd0f7",
			light: "#efefef",
			contrast: "#fffdfd",
			active: "#8cd0f7",
			inactive: "#3aa2df",
			background: "#265b97",
		},
	},
	plugins: [],
};
