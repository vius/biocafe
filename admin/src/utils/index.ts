import sha256 from "crypto-js/sha256";
import md5 from "crypto-js/md5";
import dayjs from "dayjs";
export function localGet(key: string) {
	const value = window.localStorage.getItem(key);
	try {
		return JSON.parse((window as any).localStorage.getItem(key));
	} catch (error) {
		return value;
	}
}

export function localSet(key: string, value: any) {
	window.localStorage.setItem(key, JSON.stringify(value));
}

export function localRemove(key: string) {
	window.localStorage.removeItem(key);
}

// 判断内容是否含有表情字符，现有数据库不支持。
export function hasEmoji(str = "") {
	const reg =
		/[^\u0020-\u007E\u00A0-\u00BE\u2E80-\uA4CF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF\u0080-\u009F\u2000-\u201f\u2026\u2022\u20ac\r\n]/g;
	return str.match(reg)?.length;
}

// 单张图片上传
export const uploadImgServer =
	"http://backend-api-02.newbee.ltd/manage-api/v1/upload/file";
// 多张图片上传
export const uploadImgsServer =
	"http://backend-api-02.newbee.ltd/manage-api/v1/upload/files";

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

export const timeFormat = (_row: any, _column: any, time: number) => {
	if (!time) {
		return "";
	}
	return dayjs.unix(time).format("YYYY-MM-DD HH:mm:ss");
};

export const ArrayListFormat = (list: any[], key: string) => {
	return list.map((item) => item[key]).join("、");
};

export const isLastLevelNode: any = (tree: any, targetId: any, depth = 1) => {
	for (const node of tree) {
		if (node.id === targetId && depth === 3) {
			return true;
		}
		if (node.children) {
			const found = isLastLevelNode(node.children, targetId, depth + 1);
			if (found) return found;
		}
	}
	return false;
};

export const isSecondLevelNode: any = (tree: any, targetId: any, depth = 1) => {
	for (const node of tree) {
		if (node.id === targetId && depth === 2) {
			return true;
		}
		if (node.children) {
			const found = isSecondLevelNode(node.children, targetId, depth + 1);
			if (found) return found;
		}
	}
	return false;
};
