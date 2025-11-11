import { onUnmounted } from "vue";
import Taro from "@tarojs/taro";
import { useUserState } from "./useUserState";

export const initEventAfterLogin = (initFn: () => void) => {
	const { state } = useUserState();
	const logined = state.value?.openId;
	// 如果登录直接执行
	if (logined) {
		initFn();
		return;
	}
	Taro.eventCenter.on("login-success", initFn);

	onUnmounted(() => {
		// 组件卸载时移除监听
		Taro.eventCenter.off("login-success", initFn);
	});
};
