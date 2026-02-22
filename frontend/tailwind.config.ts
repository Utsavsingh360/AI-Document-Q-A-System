import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                antigravity: {
                    50: '#f4f6fe',
                    100: '#eef2ff',
                    200: '#e0e7ff',
                    300: '#c7d2fe',
                    400: '#a5b4fc',
                    500: '#818cf8',
                    600: '#6366f1',
                    700: '#4f46e5',
                    800: '#4338ca',
                    900: '#3730a3',
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                pulseGlow: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.5" },
                }
            },
            animation: {
                float: "float 6s ease-in-out infinite",
                floatDelayed: "float 6s ease-in-out 3s infinite",
                pulseGlow: "pulseGlow 3s ease-in-out infinite",
            },
        },
    },
    plugins: [],
};
export default config;
