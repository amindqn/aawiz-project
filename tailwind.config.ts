import type { Config } from "tailwindcss"

const config = {
    darkMode: "class",
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
    prefix: "",
    
    plugins: [],
} satisfies Config;

export default config
