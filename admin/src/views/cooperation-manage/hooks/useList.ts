// import $http from '@/api'
import { reactive } from 'vue'
import axios from '@/utils/axios'

export const useList = (key: string, initValue: any = {}) => {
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
    const query: any = {
      ...state.query,
      ...state.pageInfo,
    }
    const data = await axios.get(key, query)
    const { list = [], ...pageInfo } = data
    state.list = list.map(item => ({
      ...item,
    }))
    state.pageInfo.total = pageInfo.total
  }
  const resetQuery = () => {
    state.query = {
      ...initValue
    }
    queryList()
  }
  getList()

  return {
    queryList,
    getList,
    state,
    resetQuery
  }
}
