<template>
  <div class="p-2.5">
    <section class="flex flex-wrap justify-between p-2">
      <section v-for="item in list" :ket="item.name" class="w-[162px] overflow-hidden rounded-t-md flex flex-col mb-4  bg-white rounded-lg" @click="gotoProductDetailPage(item.id)">
        <img :src="item.pic" alt="" class="w-full h-[92px]">
        <section class="text-center py-2">
          {{ item.name }}
        </section>
      </section>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { gotoProductDetailPage } from '@/hooks/navigate'
import request from '@/utils/request'
const list = ref([])
const getList = async () => {
  const data = await request({
    url: 'getResouceList',
    data: {
      resourceType: 2,
      type: 'spu'
    }
  })
  list.value = data.list || []
}
getList()
</script>