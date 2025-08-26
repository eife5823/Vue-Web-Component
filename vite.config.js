import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

export default defineConfig(({ mode }) => {
	const isDemo = mode === "demo"
	
	return {
		define: {
			"process.env": {},
		},
		plugins: [
			vue({
				template: {
					compilerOptions: {
						isCustomElement: (tag) => tag.includes("-"),
					},
				},
			}),
		],
		build: isDemo ? {
			// 示例模式：產生 HTML
			outDir: "dist",
			rollupOptions: {
				input: "index.html",
			},
		} : {
			// 函式庫模式：產生 JS/CSS
			lib: {
				entry: "src/main.js",
				formats: ["es", "cjs"],
				fileName: "index",
			},
		},
	}
})
