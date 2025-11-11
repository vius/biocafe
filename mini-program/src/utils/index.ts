import sha256 from "crypto-js/sha256";
import md5 from "crypto-js/md5";
import dayjs from "dayjs";
export const generateSign = () => {
	const privateKey = "fanxing-tech";
	const md5Key = md5(privateKey);
	// unix时间戳(秒)
	const timestamp = dayjs().unix();
	const sign = sha256(`${md5Key}-${timestamp}`).toString();
	return {
		timestamp,
		sign,
	};
};

export const timeFormat = (time) => {
	if (!time) return "";
	return dayjs.unix(time).format("YYYY-MM-DD HH:mm:ss");
};

export const getNamesFromHangList = (list = []) => {
	return list.map((item: any) => item.companyCateName).join("、");
};

export const getNamesFromWorkAddrList = (list = []) => {
	return list.map((item: any) => item.cityName).join("、");
};
