import request from '@/utils/request'
import { useUserState } from '@/hooks/useUserState'
const { isLogin } = useUserState()
// 更新tab中未读消息数量
export const refreshUnreadMessageNum = async (loop = false) => {
  if (!isLogin.value) {
    return
  }
  const res = await request({
    url: 'unreadnum',
  })
  const count = res.num
  if (count > 0) {
    setTabBadget(count + '')
  } else {
    removeTabBadget()
  }
  if (loop) {
    setTimeout(() => {
      refreshUnreadMessageNum(true)
    }, 1000 * 10);
  }
}

export const removeUnreadNum = async () => {
  const res = await request({
    url: 'readAll',
    method: 'POST'
  })
  removeTabBadget()
}
const index = 1
export const setTabBadget = (num) => {
  const text = num > 99 ? '99+' : num
  setTabBarBadge({
    index,
    text
  })
}

export const removeTabBadget = () => {
  removeTabBarBadge({
    index
  })
}