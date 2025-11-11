// import $http from '@/api'
import { reactive } from 'vue'
import axios from '@/utils/axios'
import ConfigApi from '@/api/admin/config'

export const useList = (initValue: any = {}) => {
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
      name: 'ArticleCate'
    }
    const data = await axios.get(ConfigApi.list, query)
    const { list = [], ...pageInfo } = data
    state.list = list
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
