<template>
  <section class="flex flex-wrap justify-between">
    <section class="w-full">
      <p class="title-2 mb-2">联系方式</p>
      <p v-for="item in basicInfo" :key="item" class="list-item-text">
        <span class="label">{{ item.label }}</span>
        <span class="text">{{ props.value[item.key] }}</span>
      </p>
    </section>
    <section class="mt-2 w-full">
      <p class="title-2 mb-2">联系地址</p>
      <p class="list-item-text1">
        <span class="text">{{ props.value.address }}</span>
      </p>
    </section>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { gotoProductDetailPage } from '@/hooks/navigate'
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})
const basicInfo = [{
  label: '联系人',
  key: 'contact'
}, {
  label: '联系电话',
  key: 'phone'
}, {
  label: '手机号',
  key: 'phoneNumber'
},{
  label: 'qq群',
  key: 'qq'
},{
  label: '微信号',
  key: 'wechat'
}, {
  label: '微信公众号',
  key: 'wechatPublic'
}]

</script>