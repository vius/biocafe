<template>
  <section class="w-full">
    <el-select v-model="goods" filterable remote reserve-keyword placeholder="请输入商品名称或者编码" :remote-method="remoteSearch"
      :loading="loading" @change="selectChange">
      <el-option v-for="item in options" :key="item.spuId" :label="item.name" :value="item.spuId">
      </el-option>
    </el-select>
  </section>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useVModel } from '@vueuse/core'
import axios from '@/utils/axios'
import Api from '@/api/admin/goods'
const props = defineProps(['modelValue', 'name'])
const emit = defineEmits(['update:modelValue', 'updateShop'])
const goods = useVModel(props, 'modelValue', emit)
const options = ref([])
const loading = ref(false)
const selectChange = (value) => {
  // if (!goods.value) {
  //   return {}
  // }
  const target = options.value.find(item => item.spuId === value)
  console.log('value', target)
  const data = {
    shopName: target.shopName,
    shopId: target.shopId
  }
  emit('updateShop', data)
}
const remoteSearch = async (query) => {
  if (query) {
    loading.value = true
    const params = {
      pn: 1,
      rn: 200,
      name: query,
      status: -1,
      classId: -1
    }
    const data = await axios.get(Api.list, params)
    options.value = data.list || []
    loading.value = false
    console.log('hahaha', options.value)
  } else {
    options.value = []
  }
}
if (props.name) {
  remoteSearch(props.name)
}
</script>