export default {
	pages: [
		"pages/index/index",
		"pages/xiaoxi/index",
		"pages/my/index",
		"pages/find-product/index",
		"pages/xiaoxi-detail/index",
		"pages/register-account/index",
		"pages/product/index",
		"pages/company/index",
		"pages/hezuo-list/index",
		"pages/hot-list/index",
		"pages/setting/index",
		"pages/gangwei/index",
		"pages/ruzhu/index",
		"pages/report/index",
	],
	subpackages: [
		{
			root: "article",
			pages: ["pages/article-detail/index", "pages/article/index"],
		},
		{
			root: "qiuzhi",
			pages: [
				"pages/qiuzhi-list/index",
				"pages/my-qiuzhi-list/index",
				"pages/qiuzhi/index",
				"pages/qiuzhi/detail",
			],
		},
		{
			root: "qiugou",
			pages: [
				"pages/qiugou-list/index",
				"pages/my-qiugou-list/index",
				"pages/qiugou/detail",
				"pages/qiugou/index",
			],
		},
		{
			root: "xunjia",
			pages: ["my-xunjia-list/index", "xunjia-list/index", "xunjia/index"],
		},
		{
			root: "xianzhi",
			pages: ["index/index", "detail/index", "report/index", "publish/index"],
		},
		{
			root: "xiangmu",
			pages: ["detail/index", "publish/index", "index/index"],
		},
		{
			root: "space",
			pages: ["detail/index", "index/index"],
		},
		{
			root: "peixun",
			pages: ["detail/index", "index/index", "mylist/index", "certificate/index"],
		},
	],
	window: {
		backgroundTextStyle: "light",
		navigationBarBackgroundColor: "#fff",
		navigationBarTitleText: "WeChat",
		navigationBarTextStyle: "black",
		backgroundColor: "#F7F7F7",
	},
	tabBar: {
		color: "#7A7A7A",
		selectedColor: "#32AAB7",
		backgroundColor: "#ffffff",
		list: [
			{
				pagePath: "pages/index/index",
				selectedIconPath: "images/home_active.png",
				iconPath: "images/home.png",
				text: "首页",
			},
			{
				pagePath: "pages/xiaoxi/index",
				selectedIconPath: "images/xiaoxi_active.png",
				iconPath: "images/xiaoxi.png",
				text: "消息",
			},
			{
				pagePath: "pages/my/index",
				selectedIconPath: "images/wode_active.png",
				iconPath: "images/wode.png",
				text: "我的",
			},
		],
	},
};
