import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

export default defineConfig({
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
	build: {
		lib: {
			entry: "src/main.js",
			formats: ["es", "cjs"],
			fileName: "index",
		},
	},
})
