<template>
  <div class="header !h-12">
    <div class="left flex items-center">
      <el-icon class="back" v-if="state.hasBack" @click="back">
        <Back />
      </el-icon>
      <span class="font-4 text-lg ml-1">{{ state.name }}</span>
    </div>
    <div class="right" v-show="isLogin">
      <el-popover placement="bottom" trigger="click" popper-class="popper-user-box">
        <template #reference>
          <div class="flex items-center gap-1">
            <el-icon>
              <UserFilled />
            </el-icon>
            {{ userInfo.nickName || userInfo.phone || '' }}
            <el-icon>
              <ArrowDown />
            </el-icon>
          </div>
        </template>
        <el-button type="primary" effect="dark" class="w-full" @click="logout">退出</el-button>
      </el-popover>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUser, setUserInfo } from '@/hooks/useUser'
import { useHeaderState } from '@/hooks/useHeaderState'
import axios from '@/utils/axios'
import UserApi from '@/api/user'
const { info: userInfo, isLogin } = useUser()
const router = useRouter()
const { state } = useHeaderState()
// 初始化执行方法

// 获取用户信息

// 退出登录
const logout = async () => {
  await axios.post(UserApi.logout)
  setUserInfo({})
  router.push({ path: '/login' })
}

// 返回方法
const back = () => {
  router.back()
}
</script>

<style scoped>
.header {
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.header .left .back {
  border: 1px solid #e9e9e9;
  padding: 5px;
  border-radius: 50%;
  margin-right: 5px;
  cursor: pointer;
  font-size: 24px;
}

.right>div>.icon {
  font-size: 18px;
  margin-right: 6px;
}

.author {
  margin-left: 10px;
  cursor: pointer;
}
</style>

<style></style>