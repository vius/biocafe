<template>
  <div class="xunjia-page-container p-2.5">
    <div class="list" v-if="list.length">
      <ListItem v-for="(item, index) in list" :key="item.id" :value="item"></ListItem>
      <p v-if="reachBottom" class="w-full text-center text-gray-400 py-2">{{ hasNextPage ? '正在努力加载' : '已经到底了' }}</p>
    </div>
    <nut-empty v-else description="暂无数据"></nut-empty>
  </div>
</template>

<script setup>
import ListItem from './list-item.vue'
import { computed, ref, reactive } from 'vue'
import { Search } from '@nutui/icons-vue-taro'
import request from '@/utils/request'
import { useReachBottom } from '@tarojs/taro'
console.log('我的询价列表')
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
  rn: 10,
})
const hasNextPage = ref(true)
const getList = async () => {
  const res = await request({
    url: 'myXunjiaList',
    data: {
      ...query
    }
  })
  if (query.pn === 1) {
    list.value = res.list || []
  } else {
    list.value = list.value.concat(res.list || [])
  }
  hasNextPage.value = res.total ? query.pn * 10 < res.total : false
}
const queryList = () => {
  query.pn = 1
  getList()
}
getList()
</script>

<style lang="less">
page {
  background-color: white;
}

.xunjia-page-container {
  .nut-searchbar {
    background-color: transparent;
    padding: 0;

    .nut-searchbar__search-input {
      // background-color: #f1f4fa;
      border-radius: 6px;
    }
  }
}
</style>