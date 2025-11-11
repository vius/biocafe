<template>
  <div class="mt-3 flex flex-col bg-white rounded-lg p-2.5">
    <nut-cell :title="title" is-link @click="gotoHezuoListPage(props.type)"></nut-cell>
    <section class="flex flex-wrap gap-2 mt-2">
      <section v-for="item in products" :ket="item.name" class="w-[106px] h-[48px] rounded-md overflow-hidden"
        @click="gotoCompanyPage(item.rId)">
        <img :src="item.pic" alt="" class="w-full h-full">
      </section>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { gotoHezuoListPage, gotoCompanyPage } from '@/hooks/navigate'
import request from '@/utils/request'
import { eventCenter } from '@tarojs/taro'

const props = defineProps({
  type: {
    type: Number,
    default: 1
  }
})
const title = props.type === 1 ? '合作高校' : '合作品牌'
const products = ref([])
const getList = async () => {
  const data = await request({
    url: 'getResouceList',
    data: {
      resourceType: props.type === 1 ? 3 : 4,
      type: 'shop',
      rn: 6
    }
  })
  products.value = data.list || []
}
getList()
eventCenter.on('indexPullDownRefresh', () => {
  getList()
})
</script>

<style>
.nut-cell {
  margin: 0;
  background: transparent;
  box-shadow: none;
  padding: 10px;
}

.nut-cell__title {
  height: 16px;
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 16px;
  color: #333333;
  line-height: 18px;
  text-align: left;
  font-style: normal;
  text-transform: none;
}

.nut-cell__link {
  font-size: 11px;
  width: 11px;
}
</style>