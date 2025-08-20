import { defineCustomElement } from "vue"
import "./style.css"
import Header from "./components/Header.ce.vue"
import Dialog from "./components/Dialog.ce.vue"

const HeaderElement = defineCustomElement(Header)
const DialogElement = defineCustomElement(Dialog)

// 將組件導出 (但是還沒有使用 customElements 註冊)
export { HeaderElement, DialogElement }

// 註冊組件 fn
export function register() {
	customElements.define("header-element", HeaderElement)
	customElements.define("dialog-element", DialogElement)
}
