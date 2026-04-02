/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#d84e55', // RedBus red-like
                secondary: '#1f2937',
            }
        },
    },
    plugins: [],
}
