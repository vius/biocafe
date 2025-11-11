import { getFullUrl } from "./api";
import {
	request as TaroRequest,
	getStorageSync,
	addInterceptor,
} from "@tarojs/taro";
import qs from "qs";
const interceptor = (chain) => {
	const requestParams = chain.requestParams;
	const { method = "GET", data, url } = requestParams;
	if (method === "GET") {
		requestParams.url = `${url}?${qs.stringify(data, { indices: false })}`;
		requestParams.data = undefined;
	}
	return chain.proceed(requestParams);
};
addInterceptor(interceptor);
const successCodes = [200, 201];
const request = (params: any): any => {
	const { url } = params;
	params.url = getFullUrl(url);
	const needToken = !url.includes("login");
	if (needToken) {
		const token = getStorageSync("token");
		params.header = {
			...params.header,
			token,
		};
	}
	// biome-ignore lint/suspicious/noAsyncPromiseExecutor: <explanation>
	return new Promise(async (resolve, reject) => {
		const res: any = await TaroRequest(params);
		const {
			statusCode = 200,
			data: { errNo = 0, data = {}, errMsg = "" },
			statusText = "",
		} = res;
		if (successCodes.includes(statusCode) && errNo === 0) {
			resolve(data);
		} else {
			const errorMsg = statusText || errMsg;
			const { show } = useToast({
				title: errorMsg || "请求错误",
				icon: "error",
			});
			show();
			reject(errorMsg);
		}
	});
};
export default request;
