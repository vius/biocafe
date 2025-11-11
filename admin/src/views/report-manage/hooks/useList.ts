import { reactive } from 'vue'
import type { ReportListParams, ReportListResponse } from '@/api/admin/report'

export const useList: any = (
  apiFunc: (params: ReportListParams) => Promise<ReportListResponse>,
  initValue: Partial<ReportListParams> = {}
) => {
  const state: any = reactive({
    query: {
      ...initValue
    },
    pageInfo: {
      pn: 1,
      rn: 10,
      total: 0
    },
    list: []
  })

  const queryList = () => {
    state.pageInfo.pn = 1
    getList()
  }

  const getList = async () => {
    const query = {
      ...state.query,
      ...state.pageInfo,
    }
    
    try {
      const data = await apiFunc(query)
      state.list = data.list
      state.pageInfo.total = data.total
    } catch (error) {
      console.error('Failed to fetch report list:', error)
      state.list = []
      state.pageInfo.total = 0
    }
  }

  const resetQuery = () => {
    state.query = {
      ...initValue
    }
    queryList()
  }

  // Initial load
  getList()

  return {
    queryList,
    getList,
    state,
    resetQuery
  }
}