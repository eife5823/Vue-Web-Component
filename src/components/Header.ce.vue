<template>
	<header ref="headerEl" class="header" :class="[props.mode]">
		<button
			class="header-button"
			part="button"
			type="button"
			@click="handleHeaderClick"
		>
			Click me
		</button>
		<p class="text">{{ defaultObj.name }}</p>
		<!-- <p class="testObj">{{ testObj }}</p> -->
	</header>
</template>

<script setup>
import { ref, onMounted } from "vue"

const headerEl = ref(null)
const data = ref(null)
const props = defineProps({
	mode: {
		type: String,
		default: "light",
	},
	text: {
		type: Number,
		default: 0,
	},
	testObj: {
		type: Object,
		default: () => ({}),
	},
})
const emit = defineEmits(["click"])

const defaultObj = ref({
	name: "Name",
})

const fetchCountries = async () => {
	try {
		const response = await fetch(
			"https://restcountries.com/v3.1/name/taiwan"
		)
		if (!response.ok) {
			throw new Error("Network response was not ok")
		}
		const contryInfo = await response.json()
		data.value = contryInfo[0]
		// console.log(data.value) // 輸出解析後的資料
	} catch (error) {
		console.error("Fetch error:", error) // 輸出錯誤訊息
	}
}

const setDefaultObj = (data) => {
	defaultObj.value = data
}

defineExpose({ setDefaultObj })

const handleHeaderClick = async () => {
	await fetchCountries()

	// 發送自定義事件
	const customEvent = new CustomEvent("myCustomEvent", {
		detail: data.value.capital[0],
		bubbles: true,
		composed: true,
	})

	document.dispatchEvent(customEvent)
	emit("handleHeaderClick", data.value.capital[0])
}
onMounted(() => {
	console.log("Host URL:", window.location.href)
	console.log("Origin:", window.location.origin)
	console.log("Protocol:", window.location.protocol)
	console.log("Port:", window.location.port)
})
</script>

<style scoped>
.header {
	position: fixed;
	top: 0;
	left: 0;
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100vw;
	height: 50px;
}
.header-button {
	width: 100px;
	height: 40px;
}
.light {
	background-color: #888;
}
.dark {
	background-color: #333;
}
.text {
	color: red;
}
.testObj {
	color: yellow;
}
</style>
