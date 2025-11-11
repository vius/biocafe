<template>
  <div class="w-[355px] h-[125px] bg-[#EEF6F7] even:bg-[#EEF7EF] box-border mb-2  rounded-xl  flex p-3">
    <div class="flex-1 overflow-hidden mr-3">
      <TextEllipsis class="text-base font-bold text-gray-800 mb-2 leading-6">
        询价产品: {{ props.value.spuName || '--' }}
      </TextEllipsis>
      <TextEllipsis class="title-4 leading-6 font-normal">
        需求数量: {{ props.value.cnt || '--' }}
      </TextEllipsis>
      <TextEllipsis class="title-4 leading-6 font-normal">
        询价人: {{ props.value.nickName || '--' }}
      </TextEllipsis>
      <div class="title-5 line-clamp-1">
        更新时间: {{ timeFormat(props.value.createTime) }}
      </div>
    </div>
    <div class="w-[104px] flex-shrink-0 flex flex-col justify-between pb-1">
      <span class="flex justify-end">
        <nut-tag type="success" plain> 询价中 </nut-tag>
      </span>
      <section>
        <span class="lianxi-btn mb-1.5" @click="showLianxiDialog()">联系用户</span>
        <span class="lianxi-btn" @click="gotoXunjiaDetail()">查看详情</span>
      </section>
    </div>
    <CopyPhone @close="show = false" v-if="show" :value="connection"></CopyPhone>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { setClipboardData } from '@tarojs/taro'
import { timeFormat } from '@/utils'
import { gotoXunjiaPage } from '@/hooks/navigate'
import CopyPhone from '@/components/copy-phone/index.vue'
import TextEllipsis from '@/components/text-ellipsis/index.vue'
const gotoXunjiaDetail = () => {
  gotoXunjiaPage({
    ...props.value,
    view: true
  })
}
const props = defineProps(['value'])
const connection = {
  name: props.value.nickName,
  phone: props.value.phone
}
const show = ref(false)
const showLianxiDialog = () => {
  show.value = true
}
</script>
<style>
.view-btn {
  font-weight: 500;
  font-size: 14px;
  color: #4AC4D0;
}

.lianxi-btn {
  background: linear-gradient(90deg, #57D3DF 0%, #31A8B5 100%);
  border-radius: 4px 4px 4px 4px;
  color: white;
  padding: 5px;
  text-align: center;
  font-size: 12px;
}
</style>