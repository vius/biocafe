<template>
  <div class="mt-2.5 flex items-center">
    <h2
      class="w-[42px] h-[86px] px-[13px] box-border bg-[#CCE8EC] rounded-xl flex items-center text-[#27426C] text-base leading-[22px] font-semibold shrink-0">
      新产品</h2>
    <swiper class="flex-1 !h-[78px] pl-2" v-if="list.length > 0" :display-multiple-items="2" :circular="true" :interval="2000" @click="onSwiperTap" :autoplay="true">
      <swiper-item v-for="(product, index) in list" :key="index">
        <section class="box-border pr-1.5 w-full h-full">
          <img :src="product.pic" class="w-full h-full object-cover rounded-lg" alt="Product image"  @click="gotoProductDetailPage(product.rId)"/>
        </section>
      </swiper-item>
    </swiper>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import { gotoProductDetailPage } from '@/hooks/navigate'
import request from '@/utils/request'
import { eventCenter } from '@tarojs/taro'

const productRefs = ref([])
const list = ref([])
const getList = async () => {
  const data = await request({
    url: 'getResouceList',
    data: {
      resourceType: 1,
      type: 'spu'
    }
  })
  list.value = data.list || []
}
getList()

eventCenter.on('indexPullDownRefresh', () => {
  getList()
})
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
