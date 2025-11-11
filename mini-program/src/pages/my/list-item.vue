<template>
  <section>
    <div class="h-14 px-6 active:bg-gray-100" @click="gotoPage">
      <section class="flex items-center h-full border-[#E8E8E8] border-solid border-0 border-b pl-1">
        <img :src="props.icon" class="w-6 h-6" />
        <span class="ml-3 flex-1 text-[#333333]">{{ props.text }}</span>
        <img :src="Arrow" class="w-2 h-3" />
      </section>
    </div>
  </section>
</template>
<script setup>
import Arrow from '@/images/wode/arrow_right.png'
import { useUserState } from '@/hooks/useUserState'
import { showToast } from '@tarojs/taro'

const { isLogin } = useUserState()
const props = defineProps(['text', 'icon'])
const gotoPage = (e) => {
  if (!isLogin.value) {
    showToast({
      title: '请先登录',
      icon: 'error'
    })
    e.stopPropagation()
    return
  }
}
</script>