// import $http from '@/api'
import { reactive } from 'vue'
import axios from '@/utils/axios'
import Api from '@/api/qiuzhi'
import { useUser } from '@/hooks/useUser'
const { isSuperAdmin, info } = useUser()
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
      ...state.pageInfo
    }
    if (!isSuperAdmin.value && info.value.role) {
      query.status = 10
    }
    const data = await axios.get(Api.list, query)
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
