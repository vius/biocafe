export const gotoProductDetailPage = (id) => {
	navigateTo({
		url: `/pages/product/index?id=${id}`,
	});
};

export const gotoFindProductDetailPage = (id) => {
	navigateTo({
		url: "/pages/find-product/index",
	});
};

export const gotoCompanyPage = (id, tab = 1) => {
	navigateTo({
		url: `/pages/company/index?id=${id}&tab=${tab}`,
	});
};

export const gotoRuzhuPage = (id) => {
	navigateTo({
		url: "/pages/ruzhu/index",
	});
};

export const newFeature = () => {
	const toast = useToast({
		title: "功能开发中，敬请期待！",
		icon: "none",
	});
	toast.show();
};

export const gotoGangweiListPage = (id) => {
	navigateTo({
		url: `/pages/gangwei/index?id=${id}`,
	});
};

export const gotoHezuoListPage = (type) => {
	navigateTo({
		url: `/pages/hezuo-list/index?type=${type}`,
	});
};
export const gotoHotListPage = (type) => {
	navigateTo({
		url: "/pages/hot-list/index",
	});
};
export const gotoRegisterPage = (code, openId) => {
	navigateTo({
		url: `/pages/register-account/index?code=${code}&openId=${openId}`,
	});
};
export const gotoSettingPage = () => {
	navigateTo({
		url: "/pages/setting/index",
	});
};

// 文章模块
export const gotoArticleDetailPage = (url) => {
	navigateTo({
		url: `/article/pages/article-detail/index?url=${url}`,
	});
};
export const gotoArticlePage = (tag) => {
	let url = "/article/pages/article/index";
	if (tag) {
		url += `?tag=${tag}`;
	}
	navigateTo({
		url,
	});
};

// 求职模块
export const gotoQiuZhiPage = (id) => {
	let url = "/qiuzhi/pages/qiuzhi/index";
	if (id) {
		url = `${url}?id=${id}`;
	}
	navigateTo({
		url,
	});
};
export const gotoQiuzhiShichangPage = (id) => {
	navigateTo({
		url: "/qiuzhi/pages/qiuzhi-list/index",
	});
};
export const gotoQiuzhiDetailPage = (id) => {
	navigateTo({
		url: `/qiuzhi/pages/qiuzhi/detail?id=${id}`,
	});
};
export const gotoMyQiuzhiListPage = (id) => {
	navigateTo({
		url: "/qiuzhi/pages/my-qiuzhi-list/index",
	});
};

// 求购模块
export const gotoQiuGouPage = () => {
	navigateTo({
		url: "/qiugou/pages/qiugou/index",
	});
};
export const gotoQiuGouDetailPage = (data) => {
	setStorageSync("qiugou-detail", data);
	navigateTo({
		url: "/qiugou/pages/qiugou/detail",
	});
};
export const gotoQiugouListPage = (id) => {
	navigateTo({
		url: "/qiugou/pages/qiugou-list/index",
	});
};
export const gotoMyQiugouListPage = (id) => {
	navigateTo({
		url: "/qiugou/pages/my-qiugou-list/index",
	});
};

// 询价模块
export const gotoMyXunjiaListPage = (id) => {
	navigateTo({
		url: "/xunjia/my-xunjia-list/index",
	});
};
export const gotoXunjiaPage = (data) => {
	setStorageSync("xunjia-detail", {
		...data,
	});
	navigateTo({
		url: "/xunjia/xunjia/index",
	});
};
export const gotoXunjiaListPage = (id) => {
	navigateTo({
		url: "/xunjia/xunjia-list/index",
	});
};

export const gotoMessageDetailPage = (id) => {
	console.log("gotoMessageDetailPage", id);
	navigateTo({
		url: `/pages/xiaoxi-detail/index?id=${id}`,
	});
};

// 闲置模块
export const gotoXianzhiIndexPage = (id) => {
	navigateTo({
		url: "/xianzhi/index/index",
	});
};

// 项目模块
export const gotoProjectIndexPage = () => {
	navigateTo({
		url: "/xiangmu/index/index",
	});
};

export const gotoProjectDetailPage = (id: number) => {
	navigateTo({
		url: `/xiangmu/detail/index?id=${id}`,
	});
};

export const gotoProjectPublishPage = (id: number | string = "") => {
	navigateTo({
		url: `/xiangmu/publish/index?id=${id}`,
	});
};

export const gotoSpaceIndexPage = (id: number | string = "") => {
	navigateTo({
		url: `/space/index/index?id=${id}`,
	});
};

export const gotoSpaceDetailPage = (id: number | string = "") => {
	navigateTo({
		url: `/space/detail/index?id=${id}`,
	});
};

export const gotoIdleDetailPage = (id: number | string = "") => {
	navigateTo({
		url: `/idle/detail/index?id=${id}`,
	});
};

/** 培训相关跳转 */
export const gotoPeixunIndexPage = () => {
	navigateTo({
		url: "/peixun/index/index",
	});
};

export const gotoCourseDetailPage = (id: number | string = "") => {
	navigateTo({
		url: `/peixun/detail/index?id=${id}`,
	});
};

export const gotoMyCourseListPage = () => {
	navigateTo({
		url: "/peixun/mylist/index",
	});
};

export const gotoMyIdleListPage = () => {
	const type = 2;
	navigateTo({
		url: `/xianzhi/index/index?type=${type}`,
	});
};

export const gotoReportListPage = () => {
	navigateTo({
		url: "/pages/report/index",
	});
};

export const gotoCertificateQueryPage = () => {
	navigateTo({
		url: "/peixun/certificate/index",
	});
};
