import request from '@/utils/axios'

/**
 * 举报项信息接口
 */
export interface ReportItem {
  /** 举报ID */
  id: string
  /** 创建时间 */
  createTime: string
  /** 举报内容 */
  content: string
  /** 商品名称 */
  ugcTitle: string
  /** 发布人 */
  ugcUserName: string
  /** 发布人手机号 */
  ugcPhone: string
  /** 举报人 */
  userName: string
  /** 举报人手机号 */
  phone: string
  /** 状态：1-未处理，2-已处理 */
  status: string
  /** 状态文本 */
  statusText: string
  /** 处理内容 */
  reply: string
  /** 处理时间 */
  replayTime: string
  /** 更新时间 */
  updateTime: string
}

/**
 * 举报列表查询参数
 */
export interface ReportListParams {
  /** 类型，固定为 idle */
  type?: string
  /** 商品名称 */
  ugcTitle?: string
  /** 发布人手机号 */
  ugcUserPhone?: string
  /** 发布人 */
  ugcUserName?: string
  /** 状态：0-全部，1-未处理，2-已处理 */
  status?: number
  /** 页码 */
  pn?: number
  /** 每页条数 */
  rn?: number
}

/**
 * 举报列表响应
 */
export interface ReportListResponse {
  /** 总条数 */
  total: number
  /** 列表数据 */
  list: ReportItem[]
}

/**
 * 获取举报列表
 * @param params 查询参数
 */
export function getReportList(params: ReportListParams): Promise<ReportListResponse> {
  return request.get('/admin/report/list', { ...params })
}

/**
 * 处理举报
 * @param id 举报ID
 * @param reply 处理内容
 */
export function handleReport(id: string | number, reply: string): Promise<void> {
  return request.post('/admin/report/handle', { id, reply })
}