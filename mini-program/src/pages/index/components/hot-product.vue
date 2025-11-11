<template>
  <div class="mt-3 flex flex-col bg-white rounded-lg p-2.5" v-if="products.length">
    <nut-cell title="热门产品" is-link @click="gotoHotListPage"></nut-cell>
    <section class="mt-2 flex flex-wrap justify-between">
      <section v-for="item in products" :ket="item.name"
        class="w-[162px] overflow-hidden rounded-t-md flex flex-col mb-4" @click="gotoProductDetailPage(item.rId)">
        <img :src="item.pic" alt="" class="w-full h-[92px]">
        <section class="text-section">
          {{ item.name }}
        </section>
      </section>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { gotoProductDetailPage, gotoHotListPage } from '@/hooks/navigate'
import request from '@/utils/request'
import { eventCenter } from '@tarojs/taro'
const products = ref([])
const getList = async () => {
  const data = await request({
    url: 'getResouceList',
    data: {
      resourceType: 2,
      type: 'spu',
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
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.text-section {
  font-family: PingFang SC, PingFang SC;
  font-weight: 400;
  font-size: 13px;
  color: #333333;
  line-height: 17px;
  text-align: left;
  font-style: normal;
  text-transform: none;
  overflow: hidden;
  margin-top: 6px;
  height: 35px;
}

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