import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./sections/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                'rt-blue': '#001eff',
                'rt-green': '#1ed796',
                'rt-mint': '#1ed796',
                'rt-dark': '#333333',
                'rt-bg-light': '#f8fafc',
            },
        },
    },
    plugins: [],
};
export default config;