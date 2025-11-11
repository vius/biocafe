import { createApp } from "vue";
import "./app.css";
import "./v2-theme.less";
import { refreshUnreadMessageNum } from "./utils/message";
import { getUserInfo } from "./hooks/useUserState";

const App = createApp({
	async onShow() {
		refreshUnreadMessageNum();
	},
	async onLaunch() {
		await getUserInfo();
	},
});
export default App;
