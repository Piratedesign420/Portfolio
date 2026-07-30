import { setConsoleFunction } from "three/src/utils.js"

const CLOCK_DEPRECATION = "THREE.Clock"

setConsoleFunction((method, message, ...params) => {
	if (
		method === "warn" &&
		typeof message === "string" &&
		message.includes(CLOCK_DEPRECATION)
	) {
		return
	}

	console[method](message, ...params)
})

export {}
