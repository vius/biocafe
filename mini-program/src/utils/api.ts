// const env = import.meta.env;
export const apiMap: any = {
	getBaseInfoList: "config/list",
	getResouceList: "resource/list",
	uploadImage: "common/uploadimg",
	companyApply: "company/apply",
	zhaopinList: "company/zhaopin/list",
	register: "user/bindwx",
	login: "user/loginwx",
	logout: "user/logoutwx",
	bindwx: 'user/bindwx',
	loginbyphonewx: 'user/loginbyphonewx',
	getphonevercode: "user/getphonevercode",
	updateUserInfo: "user/update",
	faQiuGou: "need/new",
	qiugouList: "need/list",
	myQiugouList: "need/mylist",
	getQiuGouDetail: "need/detail",
	updateQiugouStatus: "need/updatestatus",
	faQiuZhi: "qiuzhi/add",
	qiuzhiList: "qiuzhi/list",
	myQiuzhiList: "qiuzhi/mylist",
	qiuzhiDetail: "qiuzhi/detail",
	uodateQiuzhiStatus: "qiuzhi/update",
	updateQiuzhi: "qiuzhi/update",
	faXunjia: "askprice/new",
	getXunjiaDetail: "askprice/detail",
	myXunjiaList: "askprice/mylist",
	xunjiaList: "askprice/list",
	messageList: "notice/list",
	qyaskpricelist: "notice/qyaskpricelist",
	qyneedlist: "notice/qyneedlist",
	readAll: "notice/readall",
	getnoticedetail: "notice/detail",
	unreadnum: "notice/unreadnum",
	searchgoods: "goods/search",
	getgoodsinfo: "goods/info",
	getgoodslist: "goods/list",
	getshopinfo: "shop/info",
	getarticlelist: "aitical/list",
	// 闲置物品相关接口
	publishIdle: "idle/save",
	idleList: "idle/list",
	myIdleList: "idle/mylist",
	idleDetail: "idle/detail",
	updateIdleStatus: "idle/updatestatus",
	delIdle: "idle/del",
	submitReport: "report/new",
	// 项目相关接口
	projectList: "project/list",
	projectDetail: "project/detail",
	myProjectList: "project/mylist",
	publishProject: "project/save",
	updateProjectStatus: "project/updatestatus",
	delProject: "project/del",
	// 培训接口
	courseList: "course/list",
	courseDetail: "course/detail",
	myCourseList: "course/mylist",
	joinCourse: "course/reg",
	updateCourseStatus: "course/updatestatus",
	// 工区接口
	roomEnum: "room/enum",
	roomList: "room/list",
	roomDetail: "room/info",
	roomorderlist: "room/roomorderlist",
	// 我的举报列表
	myReportList: "report/mylist",
	// 证书查询
	queryCertificate: "certificate/query",
};

const protocol = "https";
// const host = "api.biocaftea.com";
const host = "dev.biocaftea.com";
const basePath = "gotea";
export const getFullUrl = (key: string) => {
	const path = apiMap[key];
	if (!path) {
		console.error("未找到相应的请求地址！");
		return;
	}
	const origin = `${protocol}://${host}`;
	const url = `${origin}/${basePath}/${path}`;
	return url;
};
