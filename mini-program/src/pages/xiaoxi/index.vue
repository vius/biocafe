<template>
  <div class="message-container px-2.5 py-4">
    <div class="px-1.5" @click="removeUnreadNum">
      <span class="clear-all-button bg-gray-300 text-sm">
        <img :src="ClearPng" class="w-[22px] h-[22px] flex justify-center items-center mr-2" />
        一键清除未读
      </span>
    </div>
    <nut-tabs v-model="type" background="white" class="sticky" v-if="isCompanyRole" @change="tabChange">
      <nut-tab-pane title="询价消息" :pane-key="1" class="!p-0" v-if="isCompanyAdmin || isCompanyBD"></nut-tab-pane>
      <nut-tab-pane title="求购消息" :pane-key="2" class="!p-0" v-if="isCompanyHr || isCompanyAdmin"></nut-tab-pane>
      <nut-tab-pane title="我的消息" :pane-key="3" class="!p-0"></nut-tab-pane>
    </nut-tabs>
    <div class="message-list mt-3" v-if="list.length">
      <ListItem v-for="(message) in list" :key="message.id" :value="message"></ListItem>
    </div>
    <nut-empty v-else description="暂无数据"></nut-empty>
    <p v-if="reachBottom" class="w-full text-center text-gray-400 py-2">{{ hasNextPage ? '正在努力加载' :
      '已经到底了' }}</p>
  </div>
</template>

<script setup>
import ClearPng from '@/images/message/clear.png'
import { removeUnreadNum, refreshUnreadMessageNum } from '@/utils/message'
import ListItem from './list-item.vue'
import { computed, ref, reactive, watch } from 'vue'
import { Search } from '@nutui/icons-vue-taro'
import request from '@/utils/request'
import { useReachBottom } from '@tarojs/taro'
import { useUserState } from '@/hooks/useUserState'
const {
  isLogin,
  state,
  isCompanyHr,
  isCompanyBD,
  isCompanyAdmin,
  isCompanyRole
} = useUserState()
const show = ref(false)
const reachBottom = ref(false)
useReachBottom(() => {
  reachBottom.value = true
  if (hasNextPage.value) {
    query.pn += 1
    getList()
  }
})
const list = ref([])
const query = reactive({
  pn: 1,
  rn: 10
})
const type = ref(isCompanyRole.value ? (isCompanyHr.value ? 2 : 1) : 3)
const hasNextPage = ref(true)
const urlMap = {
  1: 'qyaskpricelist',
  2: 'qyneedlist',
  3: 'messageList'
}
const getList = async () => {
  const url = urlMap[type.value.toString()]
  const res = await request({
    url,
    data: {
      ...query
    }
  })
  if (query.pn === 1) {
    list.value = res.list || []
    getNewStartIdMap[type.value] = res.list && res.list.length ? res.list[0].id : 1
    startLoop()
  } else {
    list.value = list.value.concat(res.list || [])
  }
  hasNextPage.value = res.total ? query.pn * 10 < res.total : false
}
const newMessageTimeOut = 1000 * 10
const visible = useVisible();
const getNewStartIdMap = {
  1: 1,
  2: 1,
  3: 1
};
const tabChange = () => {
  console.log('tabchange')
  stopLoop()
  queryList()
}
const getNewMessageList = async () => {
  const url = urlMap[type.value.toString()]
  const splitId = getNewStartIdMap[type.value]
  const res = await request({
    url,
    data: {
      getNewStartId: splitId
    }
  })
  const newList = res.list || []
  if (newList.length) {
    getNewStartIdMap[type.value] = newList[0].id
    list.value = [...newList, ...list.value]
  }
}
let timer = null
const startLoop = () => {
  if (timer) {
    stopLoop()
  }
  timer = setInterval(() => {
    getNewMessageList()
  }, newMessageTimeOut);
}
const stopLoop = () => {
  clearInterval(timer)
  timer = null
}
watch(() => visible.value, (val) => {
  if (val) {
    refreshUnreadMessageNum()
    getNewMessageList()
    startLoop()
  } else {
    stopLoop()
  }
}, {
  immediate: false
})
const queryList = () => {
  query.pn = 1
  reachBottom.value = false
  getList()
}
getList()

</script>

<style lang="less">
page {
  background-color: #ffffff;
}

.message-container {
  width: 375px;
  box-sizing: border-box;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

.clear-all-button {
  display: flex;
  align-items: center;
  justify-content: center;
  // background-color: #f5f5f5;
  background-color: transparent;
  color: #666;
  font-size: 14px;
  height: 40px;
  border-radius: 36px;
}


.bg-mint {
  background-color: #f0f7f7;
}

.bg-white {
  background-color: #ffffff;
}
</style>
