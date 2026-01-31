/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    900: '#0f1e40', /* Primary Brand Color */
                    800: '#1a2b55',
                },
                yellow: {
                    400: '#fcb900', /* Primary Action Color */
                    500: '#e5a800',
                },
                gray: {
                    50: '#f9fafb',
                    100: '#f4f5f7', /* Panel Background */
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Saira', 'sans-serif'],
            },
            maxWidth: {
                'container': '1320px', /* Precise Figma width */
            }
        },
    },
    plugins: [],
}
