import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router/index'
import { useUser } from '@/hooks/useUser'
const { isSuperAdmin, isLogin, info } = useUser()
const ErrorCode = {
  notLogin: 10001
}

const axiosIns: any = axios.create({
  baseURL: '/gotea',
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With':'XMLHttpRequest',
    post:{
      'Content-Type':'application/json'
    }
  },
});


// 请求拦截器，内部根据返回值，重新组装，统一管理。
axiosIns.interceptors.response.use(res => {
  if (!res || typeof res.data !== 'object') {
    ElMessage.error('服务端异常！')
    return Promise.reject(res)
  }
  const data = res.data || {}
  const errCode = data.errNo
  const message = data.errMsg
  if (+errCode !== 0) {
    if (message) ElMessage.error(message)
    if (errCode === ErrorCode.notLogin) {
      router.push({ path: '/login' })
    }
    return Promise.reject(res.data)
  }

  return data.data
})

axiosIns.interceptors.request.use(config => {
  if(!isLogin.value || isSuperAdmin.value){
    return config
  }
  const { shopId }: any = info.value
  if(!shopId){
    return config
  }
  if (config.method === 'get') {
    config.params = { ...config.params,  shopId };
  } else {
    // 如果是 POST 或其他请求方法，将参数添加到 data
    config.data = { ...config.data, shopId };
  }
  console.log('config ===>>>>', config)
  return config
})

const axiosGet = axiosIns.get
axiosIns.get = (url, data, options= {})=>{
  return axiosGet(url, {
    params: data,
    ...options
  })
}


export default axiosIns