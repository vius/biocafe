import { computed, reactive, ref } from "vue"
import UserApi from '@/api/user'
import { ElMessage } from "element-plus"
import router from '@/router/index'

enum ROLE {
  COMMON = 1,
  COMPANYADMIN = 101,
  HR = 102,
  BD = 103,
  SUPERADMIN = 1000
}
const user = ref({})
export const getUserInfo = async () => {
  const res = await fetch(`/gotea${UserApi.getUserInfo}`)
  const successNo = [200, 201]
  if (successNo.includes(res.status)) {
    const { errNo, data, errMsg = '请求失败' } = await res.json()
    if (errNo === 10001) {
      router.push({ path: '/login' })
      return
    }
    if (errNo === 0) {
      user.value = data
    } else {
      ElMessage.error(errMsg)
    }
  }
}
export const setUserInfo = (value) => {
  user.value = {
    ...value
  }
}
const role = computed(() => {
  return user.value.userType
})
const userRoles = computed(() => {
  return user.value.userRoles || []
})
const isLogin = computed(() => {
  return !!role.value
})
const isSuperAdmin = computed(() => {
  return role.value === ROLE.SUPERADMIN
})
const isCompanyAdmin = computed(() => {
  return userRoles.value.includes(ROLE.COMPANYADMIN)
})
const isCommonUser = computed(() => {
  return userRoles.value.includes(ROLE.COMMON)
})
const isCompanyHr = computed(() => {
  return userRoles.value.includes(ROLE.HR)
})
const isCompanyBD = computed(() => {
  return userRoles.value.includes(ROLE.BD)
})
export const useUser = () => {
  return {
    isSuperAdmin,
    isCompanyAdmin,
    isCommonUser,
    isCompanyHr,
    info: user,
    isLogin,
    setUserInfo,
    isCompanyBD
  }
}