<template>
  <div class="min-h-screen bg-gray-100 p-3">
    <div class="w-full mx-auto">
      <!-- 欢迎消息 -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 class="text-3xl font-bold text-gray-800">欢迎回来, {{ userInfo.nickName || userInfo.phone }}</h1>
        <p class="text-gray-600 mt-4">今天是 {{ currentDate }}，祝您工作愉快！</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUser } from '@/hooks/useUser'
import { useHeaderState } from '@/hooks/useHeaderState'
const { updateHasBack, updatePageName } = useHeaderState()
updateHasBack(false)
updatePageName('')
const { info: userInfo } = useUser()
const currentDate = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
</script>