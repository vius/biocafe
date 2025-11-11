<template>
  <div class="w-[355px] h-[125px] bg-[#EEF6F7] even:bg-[#EEF7EF] box-border mb-2  rounded-xl  flex p-3 py-[13px]">
    <div class="flex-1 overflow-hidden">
      <h1 class="text-base font-bold text-gray-800 mb-3 leading-6 line-clamp-1">
        求购产品: {{ props.value.spuName || '--' }}
      </h1>
      <div class="title-4 leading-5 font-normal line-clamp-1">
        求购数量: {{ props.value.cnt || '--' }}
      </div>
      <div class="title-4 leading-5 font-normal line-clamp-1">
        发布人: {{ props.value.nickName || '--' }}
      </div>
      <div class="title-5 line-clamp-1">
        更新时间: {{ timeFormat(props.value.createTime) }}
      </div>
    </div>
    <div class="w-[104px] flex-shrink-0 flex flex-col justify-between pb-1">
      <span class="flex justify-end">
        <nut-tag type="success" plain> {{ props.value.statusText}} </nut-tag>
      </span>
      <section>
        <span class="lianxi-btn mb-1.5" @click="changeStatus">{{ props.value.status === 1 ? '停止求购' : '继续求购' }}</span>
        <span class="lianxi-btn" @click="gotoQiuGouDetail(props.value)">查看详情</span>
      </section>
    </div>
    <nut-dialog teleport="#app" title="联系信息" v-model:visible="showLianxiInfo" ok-text="复制" @ok="copy">
      <p class="flex gap-2 leading-4 mb-2 text-sm">
        <span>联系人:</span>
        <span>{{ props.value.nickName }}</span>
      </p>
      <p class="flex gap-2 leading-4 text-sm">
        <span>联系方式:</span>
        <span>{{ props.value.phone }}</span>
      </p>
    </nut-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { setClipboardData } from '@tarojs/taro'
import { timeFormat } from '@/utils'
import { gotoQiuGouDetailPage } from '@/hooks/navigate'
import { setStorageSync, getStorageSync } from '@tarojs/taro'
import request from '@/utils/request'
const emits = defineEmits(['refresh'])
const gotoQiuGouDetail = (data) => {
  gotoQiuGouDetailPage(data)
}
const props = defineProps(['value'])
const showGangweiInfo = ref(false)
const showGangweiDialog = (show = true) => {
  showGangweiInfo.value = show
}
const showLianxiInfo = ref(false)
const showLianxiDialog = (show = true) => {
  showLianxiInfo.value = show
}
const copy = () => {
  setClipboardData({
    data: props.value.phone,
    success: function (res) {
    }
  })
}
const changeStatus = async () => {
  console.log('props value', props.value)
  await request({
    url: 'updateQiugouStatus',
    method: 'POST',
    data: {
      status: props.value.status === 1 ? 3 : 1,
      id: props.value.id
    }
  })
  emits('refresh')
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