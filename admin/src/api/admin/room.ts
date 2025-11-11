import request from "@/utils/axios";
import type { ListResponse } from "@/types/common";

/**
 * 空间管理相关接口
 * 根据Apifox文档定义
 */

/**
 * 公区信息接口
 */
export interface RoomItem {
	/** 公区ID */
	id: number;
	/** 公区名称 */
	name: string;
	/** 区域编码 */
	area: string;
	/** 区域名称 */
	areaName: string;
	/** 详细地址 */
	address: string;
	/** 管理人 */
	contact: string;
	/** 手机号 */
	phone: string;
	/** 状态：1-启用，2-停用 */
	status: number;
	/** 状态名称 */
	statusName: string;
	/** 创建时间（秒级时间戳） */
	createTime: number;
	/** 更新时间（秒级时间戳） */
	updateTime: number;
	/** 空间类型 */
	space: string;
	/** 展示定价 */
	price: string;
	/** 容纳人数 */
	nums: string;
	/** 介绍说明 */
	info: string;
	/** 介绍图片 */
	pic: string;
}

/**
 * 公区列表查询参数
 */
export interface RoomListParams {
	/** 公区名称 */
	name?: string;
	/** 区域编码 */
	area?: string;
	/** 状态：-1-全部，1-启用，2-停用 */
	status?: number;
	/** 页码 */
	pn?: number;
	/** 每页条数 */
	rn?: number;
}

/**
 * 空间类型枚举
 */
export interface SpaceEnums {
	/** 地区枚举 */
	area: Array<{
		label: string;
		value: number;
	}>;
	/** 人数枚举 */
	nums: Array<{
		label: string;
		value: number;
	}>;
	/** 空间类型枚举 */
	space: Array<{
		label: string;
		value: number;
	}>;
}

/**
 * 预约信息接口
 */
export interface RoomReservation {
	/** 预约ID */
	id: number;
	/** 开始时间（秒级时间戳） */
	beginTime: number;
	/** 结束时间（秒级时间戳） */
	endTime: number;
	/** 预约人姓名 */
	name: string;
	/** 预约人手机号 */
	phone: string;
	/** 预约状态：1-有效 */
	status: number;
	/** 会议室ID */
	roomSkuId: number;
	/** 创建时间（秒级时间戳） */
	createTime: number;
	/** 更新时间（秒级时间戳） */
	updateTime: number;
}

/**
 * 预约列表查询参数
 */
export interface RoomReservationParams {
	/** 会议室ID */
	roomId: number;
	/** 页码 */
	pn?: number;
	/** 每页条数 */
	rn?: number;
	/** 开始时间（秒级时间戳） */
	beginTime?: number;
	/** 结束时间（秒级时间戳） */
	endTime?: number;
}

/**
 * 新增预约参数
 */
export interface AddRoomReservationParams {
	/** 预约人姓名 */
	name: string;
	/** 预约人手机号 */
	phone: string;
	/** 会议室ID */
	roomId: number;
	/** 开始时间（秒级时间戳） */
	beginTime: number;
	/** 结束时间（秒级时间戳） */
	endTime: number;
}

/**
 * 获取公区列表
 * @param params 查询参数
 */
export function getRoomList(
	params?: RoomListParams,
): Promise<ListResponse<RoomItem>> {
	return request.get("/admin/room/roomlist", { ...params });
}

/**
 * 获取公区详情
 * @param id 公区ID
 */
export function getRoomDetail(id: string | number): Promise<RoomItem> {
	return request.get("/admin/room/roominfo", { id });
}

/**
 * 保存公区信息（新增/编辑）
 * @param data 公区数据
 */
export function saveRoom(data: {
	/** 公区ID，编辑时必传 */
	id?: string | number;
	/** 公区名称 */
	name: string;
	/** 区域编码 */
	area: string;
	/** 空间类型 */
	space: string;
	/** 展示定价 */
	price: string;
	/** 容纳人数 */
	nums: string;
	/** 介绍说明 */
	info: string;
	/** 介绍图片 */
	pics: string[];
}): Promise<void> {
	return request.post("/admin/room/roomadd", data);
}

/**
 * 获取空间相关枚举值
 */
export function getRoomEnums(): Promise<SpaceEnums> {
	return request.get("/admin/room/enum");
}

/**
 * 更新空间状态（上下架）
 * @param id 空间ID
 * @param status 状态：1-上架，2-下架
 */
export function updateRoomStatus(
	id: string | number,
	status: number,
): Promise<void> {
	return request.post("/admin/room/updatestatus", { id, status });
}

/**
 * 删除空间
 * @param id 空间ID
 */
export function deleteRoom(id: string | number): Promise<void> {
	return request.post("/admin/room/roomdel", { id });
}

/**
 * 获取预约列表
 * @param params 查询参数
 */
export function getRoomReservationList(
	params: RoomReservationParams,
): Promise<ListResponse<RoomReservation>> {
	return request.get("/admin/room/roomorderlist", params);
}

/**
 * 新增预约
 * @param data 预约数据
 */
export function addRoomReservation(
	data: AddRoomReservationParams,
): Promise<void> {
	return request.post("/admin/room/roomorderadd", data);
}

/**
 * 取消预约
 * @param id 预约ID
 */
export function deleteRoomReservation(id: number): Promise<void> {
	return request.post("/admin/room/roomorderdel", { id });
}

/**
 * 工区信息接口
 */
export interface WorkAreaItem {
	/** 工区ID */
	id: number;
	/** 工区名称 */
	name: string;
	/** 区域编码 */
	area: string;
	/** 区域名称 */
	areaName: string;
	/** 详细地址 */
	address: string;
	/** 管理人 */
	contact: string;
	/** 手机号 */
	phone: string;
	/** 状态：1-启用，2-停用 */
	status: number;
	/** 状态名称 */
	statusName: string;
	/** 创建时间（秒级时间戳） */
	createTime: number;
	/** 更新时间（秒级时间戳） */
	updateTime: number;
}

/**
 * 工区列表查询参数
 */
export interface WorkAreaListParams {
	/** 工区名称 */
	name?: string;
	/** 区域编码 */
	area?: string;
	/** 状态：-1-全部，1-启用，2-停用 */
	status?: number;
	/** 页码 */
	pn?: number;
	/** 每页条数 */
	rn?: number;
}

/**
 * 获取工区列表
 * @param params 查询参数
 */
export function getWorkAreaList(
	params?: WorkAreaListParams,
): Promise<ListResponse<WorkAreaItem>> {
	return request.get("/admin/room/roommanagelist", { ...params });
}

/**
 * 获取工区详情
 * @param id 工区ID
 */
export function getWorkAreaDetail(id: string | number): Promise<WorkAreaItem> {
	return request.get("/admin/room/roommanageinfo", { id });
}

/**
 * 保存工区信息（新增/编辑）
 * @param data 工区数据
 */
export function saveWorkArea(data: {
	/** 工区ID，编辑时必传 */
	id?: string | number;
	/** 工区名称 */
	name: string;
	/** 区域编码 */
	area: string;
	/** 详细地址 */
	address: string;
	/** 管理人 */
	contact: string;
	/** 手机号 */
	phone: string;
	/** 状态：1-启用，2-停用 */
	status: number;
}): Promise<void> {
	return request.post("/admin/room/roommanageadd", data);
}
