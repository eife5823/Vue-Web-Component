<template>
	<section class="dialog">
		<div class="dialog-header">
			<slot name="header" />
			<button type="button" class="btn-close" @click="closeDialog">
				X
			</button>
		</div>
		<div class="dialog-content">
			<slot name="content" />
		</div>
		<div class="dialog-footer">
			<slot name="footer" />
		</div>
	</section>
</template>

<script setup>
const emit = defineEmits(["closeDialog"])
const props = defineProps({
	width: {
		type: String,
		default: "100vh",
	},
})
const closeDialog = () => {
	// 發送自定義事件
	const closeDialog = new CustomEvent("closeDialog", {
		detail: "closeDialog",
		bubbles: true,
		composed: true,
	})

	document.dispatchEvent(closeDialog)
	emit("closeDialog")
}
</script>

<style scoped>
.dialog {
	position: relative;
	width: v-bind($props.width);
	height: 200px;
	background-color: #fff;
	border-radius: 10px;
}
.dialog-header {
	padding: 10px 0;
	width: 100%;
	color: black;
}
.dialog-content {
	color: red;
	font-size: 20px;
}
.dialog-footer {
	display: flex;
	justify-content: center;
	position: absolute;
	bottom: 0;
	left: 0;
	width: 100%;
	height: 30px;
	padding: 5px 0;
}
.btn-close {
	font-size: 16px;
	cursor: pointer;
	position: absolute;
	top: 10px;
	right: 10px;
}
</style>
