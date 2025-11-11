import request from "@/utils/axios";

/**
 * 闲置物品项信息接口
 */
export interface IdleItem {
  /** 闲置物品ID */
  id: string
  /** 用户ID */
  uid: string
  /** 标题 */
  title: string
  /** 内容描述 */
  content: string
  /** 图片列表 */
  pics: string[]
  /** 地址 */
  address: string
  /** 品牌 */
  brand: string
  /** 分类ID */
  cateId: string
  /** 分类名称 */
  cateText: string
  /** 状态：0-下架，1-上架，2-已删除 */
  status: number
  /** 状态文本 */
  statuText: string
  /** 用户名 */
  userName: string
  /** 手机号 */
  phone: string
  /** 微信号 */
  weixin: string
  /** 邮箱 */
  email: string
  /** 价格类型 */
  priceType: string
  /** 价格 */
  price: number
  /** 创建时间 */
  createTime: string
  /** 更新时间 */
  updateTime: string
}

/**
 * 闲置物品列表查询参数
 */
export interface IdleListParams {
  /** 发布人 */
  userName?: string
  /** 发布手机号 */
  phone?: string
  /** 商品名称 */
  content?: string
  /** 分类ID */
  cateId?: number
  /** 状态：0-下架，1-上架 */
  status?: number
  /** 页码 */
  pn?: number
  /** 每页条数 */
  rn?: number
}

/**
 * 闲置物品列表响应
 */
export interface IdleListResponse {
  /** 总条数 */
  total: number
  /** 列表数据 */
  list: IdleItem[]
}

/**
 * 获取闲置物品列表
 * @param params 查询参数
 */
export function getIdleList(params: IdleListParams): Promise<IdleListResponse> {
  return request.get('/admin/idle/list', { ...params })
}

/**
 * 更新闲置物品状态（上下架）
 * @param id 闲置物品ID
 * @param status 状态：0-下架，1-上架
 */
export function updateIdleStatus(id: string | number, status: number): Promise<void> {
  return request.post('/admin/idle/updatestatus', { id, status })
}
