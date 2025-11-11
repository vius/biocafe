<template>
  <div class="p-2.5">
    <section class="flex flex-wrap justify-between p-2">
      <section v-for="item in list" :ket="item.name" class="w-[162px] overflow-hidden rounded-t-md flex flex-col mb-4  bg-white rounded-lg" @click="gotoCompanyPage(item.rId)">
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
import { gotoCompanyPage } from '@/hooks/navigate'
import { useRouter, setNavigationBarTitle } from '@tarojs/taro'
import request from '@/utils/request'
const { params = {} } = useRouter()
const resourceType = (+params.type || 1) + 2
const title = +params.type === 1 ? '合作高校' : '合作品牌'
setNavigationBarTitle({
  title
})
const list = ref([])
const getList = async () => {
  const data = await request({
    url: 'getResouceList',
    data: {
      resourceType,
      type: 'shop'
    }
  })
  list.value = data.list || []
}
getList()
</script>