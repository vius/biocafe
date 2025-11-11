// import { ref, computed } from 'vue'
import { login } from "@tarojs/taro";
import request from "@/utils/request";
import { refreshUnreadMessageNum } from "@/utils/message";
import Taro from "@tarojs/taro";
enum ROLE {
	COMMON = 1,
	COMPANY = 100,
	SUPERADMIN = 1000,
}
enum COMPANY_ROLE {
	ADMIN = 101,
	HR = 102,
	BD = 103,
}
const user = ref({
	nickName: "",
	phone: "",
	userType: "",
	token: "",
	openId: "",
	logout: false,
});

const isLogin = computed(() => !!user.value.token);
const isBindPhone = computed(() => !!user.value.phone);

export const getUserInfo = async () => {
	await login({
		async success(data) {
			const { code } = data || {};
			console.log("code", code);
			if (code) {
				const res = await request({
					url: "login",
					method: "POST",
					data: {
						code,
					},
				});
				updateUserInfo(res);
				refreshUnreadMessageNum(true);
				Taro.eventCenter.trigger("login-success");
			}
		},
	});
};
const role: any = computed(() => {
	return user.value.userType;
});
const isSuperAdmin = computed(() => {
	return role.value === ROLE.SUPERADMIN;
});
const isCommonUser = computed(() => {
	return role.value === ROLE.COMMON;
});
const isCompanyRole = computed(() => {
	const res = role.value === ROLE.COMPANY;
	console.log("res", res);
	return res;
});
const isCompanyAdmin = computed(() => {
	const userRoles = user.value.userRoles || [];
	return userRoles.includes(COMPANY_ROLE.ADMIN);
});
const isCompanyHr = computed(() => {
	const userRoles = user.value.userRoles || [];
	return userRoles.includes(COMPANY_ROLE.HR);
});
const isCompanyBD = computed(() => {
	const userRoles = user.value.userRoles || [];
	return userRoles.includes(COMPANY_ROLE.BD);
});
export const updateUserInfo = (value) => {
	user.value = Object.assign({}, user.value, {
		...value,
	});
	const { token } = value;
	if (token) {
		setStorageSync("token", token);
		console.log("after login", token);
	}
};
export const useUserState = () => {
	return {
		state: user,
		isLogin,
		isCompanyHr,
		isCompanyBD,
		isCompanyAdmin,
		isCompanyRole,
		isCommonUser,
		isSuperAdmin,
		isBindPhone,
		updateUserInfo,
	};
};
