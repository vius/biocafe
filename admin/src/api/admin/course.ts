import request from "@/utils/axios";
import type { ListResponse } from "@/types/common";

/**
 * 课程项信息接口
 */
interface CourseItem {
	/** 课程ID */
	id: number;
	/** 课程标题 */
	title: string;
	/** 课程分类ID */
	cateId: number;
	/** 城市ID */
	cityId: number;
	/** 课程分类文本 */
	cateText: string;
	/** 城市文本 */
	cityText: string;
	/** 具体地址 */
	address: string;
	/** 课程简介 */
	info: string;
	/** 头图 */
	headPics: string;
	/** 创建时间 */
	createTime: number;
	/** 更新时间 */
	updateTime: number;
	/** 课程内容 */
	content: {
		/** 图片 */
		img: string;
		/** 文本 */
		text: string;
	};
	/** 课程场次列表 */
	sessionList: CourseSession[];
}

/**
 * 课程场次接口
 * 根据Apifox文档定义：/gotea/admin/course/detail
 */
export interface CourseSession {
	/** 场次ID */
	id: number;
	/** 开始时间（秒级时间戳） */
	startTime: number;
	/** 结束时间（秒级时间戳） */
	stopTime: number;
}

/**
 * 报名记录接口
 * 根据Apifox文档定义：/gotea/admin/course/reglist
 */
export interface Registration {
	/** 报名ID */
	id: number;
	/** 报名时间（秒级时间戳） */
	createTime: number;
	/** 用户姓名 */
	userName: string;
	/** 手机号 */
	phone: string;
	/** 课程ID */
	courseId: string;
	/** 课程标题 */
	courseTitle: string;
	/** 场次信息 */
	session: Record<string, any>;
	/** 城市ID */
	cityId: string;
	/** 城市名称 */
	cityText: string;
	/** 具体地址 */
	address: string;
	/** 支付状态：1-待缴费，2-已缴费，3-已取消 */
	payStatus: number;
}

/**
 * 课程详情接口
 * 根据Apifox文档定义：/gotea/admin/course/detail
 */
export interface CourseDetail {
	/** 课程ID */
	id: number;
	/** 课程标题 */
	title: string;
	/** 课程分类ID */
	cateId: number;
	/** 城市ID */
	cityId: number;
	/** 课程分类文本 */
	cateText: string;
	/** 城市文本 */
	cityText: string;
	/** 具体地址 */
	address: string;
	/** 课程简介 */
	info: string;
	/** 头图 */
	headPics: string[];
	/** 详情图 */
	pics: string[];
	/** 创建时间（秒级时间戳） */
	createTime: number;
	/** 更新时间（秒级时间戳） */
	updateTime: number;
	/** 课程内容 */
	content: string;
	/** 课程亮点 */
	feature: string;
	/** 课程场次列表 */
	sessionList: CourseSession[];
}

/**
 * 课程列表查询参数
 */
export interface CourseListParams {
	/** 课程名称 */
	content?: string;
	/** 状态：0-下架，1-上架 */
	status?: number;
	/** 页码 */
	pn?: number;
	/** 每页条数 */
	rn?: number;
	/** 开始时间 */
	startTime?: string | number;
	/** 结束时间 */
	endTime?: string | number;
}

/**
 * 获取课程列表
 * @param params 查询参数
 */
export function getCourseList(
	params?: CourseListParams,
): Promise<ListResponse<CourseItem>> {
	return request.get("/admin/course/list", { ...params });
}

/**
 * 获取课程详情请求参数
 * 根据Apifox文档定义：/gotea/admin/course/detail
 */
export interface CourseDetailParams {
	/** 课程ID */
	id?: string;
	/** 课程标题 */
	title?: string;
	/** 分类ID */
	cateId?: string;
	/** 城市ID */
	cityId?: string;
	/** 具体地址 */
	address?: string;
	/** 课程简介 */
	info?: string;
	/** 课程内容、详情图 */
	content?: string;
	/** 头图 */
	headPics?: string;
	/** 场次列表 */
	sessionList?: string[];
}

/**
 * 获取课程详情
 * @param params 查询参数
 * @returns 课程详情信息
 * @example
 * // 根据ID获取课程详情
 * getCourseDetail({ id: '123' })
 */
export function getCourseDetail(
	params: CourseDetailParams,
): Promise<CourseDetail> {
	return request.get("/admin/course/detail", params);
}

/**
 * 保存课程信息（新增/编辑）
 * @param data 课程数据
 */
export function saveCourse(data: any): Promise<void> {
	return request.post("/admin/course/save", data);
}

/**
 * 更新课程状态
 * @param id 课程ID
 * @param status 状态：0-下架，1-上架
 */
export function updateCourseStatus(id: string, status: number): Promise<void> {
	return request.post("/admin/course/updatestatus", { id, status });
}

/**
 * 删除课程
 * @param id 课程ID
 */
export function deleteCourse(id: string): Promise<void> {
	return request.post("/admin/course/del", { id });
}

/**
 * 更新课程虚拟报名人数
 * @param id 课程ID
 * @param count 虚拟报名人数
 */
export function updateVirtualNumber(
	id: string,
	initRegNum: number,
): Promise<void> {
	return request.post("/admin/course/updatenumber", { id, initRegNum });
}

/**
 * 检查场次是否可以删除
 * @param sessionId 场次ID
 */
export function checkSessionCanDelete(
	sessionId: string,
): Promise<{ canDelete: boolean }> {
	return request.post("/admin/course/sessioncandel", { sessionId });
}

/**
 * 报名记录列表查询参数
 * 根据Apifox文档定义：/gotea/admin/course/reglist
 */
export interface RegistrationListParams {
	/** 课程ID */
	coureseId?: number;
	/** 用户姓名 */
	userName?: string;
	/** 手机号 */
	phone?: string;
	/** 报名开始时间 */
	regStartTime?: string;
	/** 报名结束时间 */
	regStopTime?: string;
	/** 页码 */
	pn?: number;
	/** 每页条数 */
	rn?: number;
}

/**
 * 获取报名记录列表
 * @param params 查询参数
 */
export function getRegistrationList(
	params?: RegistrationListParams,
): Promise<ListResponse<Registration>> {
	return request.get("/admin/course/reglist", { ...params });
}

/**
 * 保存报名信息（编辑）
 * @param data 报名数据
 */
export function saveRegistration(data: {
	/** 报名ID，编辑时必传 */
	id: number;
	/** 课程ID */
	courseId: string;
	/** 场次ID */
	sessionId?: string;
}): Promise<void> {
	return request.post("/admin/course/regsave", data);
}

/**
 * 更新报名支付状态
 * @param id 报名ID
 * @param payStatus 支付状态：0-未支付，1-已支付
 */
export function updateRegistrationPayment(
	id: number,
	payStatus: number,
): Promise<void> {
	return request.post("/admin/course/regupdatepaystatus", { id, payStatus });
}

// 导出 CourseApi map 参考common.ts
enum CourseApi {
	list = "/admin/course/list",
	detail = "/admin/course/detail",
	save = "/admin/course/save",
	updatestatus = "/admin/course/updatestatus",
	delete = "/admin/course/del",
	updatenumber = "/admin/course/updateinitregnum",
	sessionCanDelete = "/admin/course/sessioncandel",
}
export default CourseApi;
