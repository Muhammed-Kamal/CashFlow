/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: "#2563EB",
                secondary: "#1E293B",
                accent: "#10B981",
                // Enforcing strict Light/Dark background requirements
                surface: {
                    light: "#FFFFFF",
                    dark: "#000000"
                },
                background: {
                    light: "#F1F5F9", // Slightly off-white for body background to make surface pop
                    dark: "#000000"   // Pure black for dark mode body
                },
                text: {
                    light: "#000000",
                    dark: "#FFFFFF"
                }
            },
            fontFamily: {
                sans: ['Tajawal', 'sans-serif'], // Enforcing Arabic font globally
            },
            keyframes: {
                'fade-in-up': {
                    '0%': {
                        opacity: '0',
                        transform: 'translateY(20px)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateY(0)'
                    },
                },
                'fadeInUp': {
                    '0%': {
                        opacity: '0',
                        transform: 'translateY(12px)',
                        filter: 'blur(8px)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateY(0)',
                        filter: 'blur(0)'
                    },
                },
                'fadeIn': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                }
            },
            animation: {
                'fade-in-up': 'fade-in-up 0.6s ease-out forwards'
            }
        },
    },
    plugins: [],
}
