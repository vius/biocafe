<template>
  <div class="w-[355px] h-[135px] bg-[#EEF6F7] even:bg-[#EEF7EF] box-border mb-2  rounded-xl  flex p-3 py-[13px]">
    <div class="flex-1 overflow-hidden">
      <h1 class="text-base font-bold text-gray-800 mb-2.5 leading-4 line-clamp-1">
        {{ props.value.gangweiName }}
      </h1>
      <div class="title-4 leading-5 font-normal line-clamp-1">
        工作地点: {{ getNamesFromWorkAddrList(props.value.workAddrList) || '--' }}
      </div>
      <div class="title-4 leading-5 font-normal line-clamp-1">
        意向行业: {{ getNamesFromHangList(props.value.hangyeList) || '--' }}
      </div>
      <div class="title-4 leading-5 font-normal line-clamp-1">
        个人介绍: {{ props.value.gerenDesc || '--' }}
      </div>
      <div class="title-5 line-clamp-1">
        更新时间: {{ timeFormat(props.value.updateAt) }}
      </div>
    </div>
    <div class="w-[104px] flex-shrink-0 flex flex-col justify-between pb-1">
      <span class="flex justify-end">
        <nut-tag type="success" plain> 求职中 </nut-tag>
      </span>
      <section>
        <span class="lianxi-btn mb-1.5" @click="showLianxiDialog()">联系用户</span>
        <span class="lianxi-btn" @click="gotoQiuzhiDetailPage(props.value.qiuzhiId)">查看详情</span>
      </section>
    </div>
    <nut-dialog teleport="#app" title="联系信息" v-model:visible="showLianxiInfo" ok-text="复制" @ok="copy">
      <p class="flex gap-2 leading-4 mb-2 text-sm">
        <span>联系人:</span>
        <span>{{ props.value.lianxiren }}</span>
      </p>
      <p class="flex gap-2 leading-4 text-sm">
        <span>联系方式:</span>
        <span>{{ props.value.phoneStr }}</span>
      </p>
    </nut-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { setClipboardData } from '@tarojs/taro'
import { gotoQiuzhiDetailPage } from '@/hooks/navigate'
import { timeFormat, getNamesFromHangList, getNamesFromWorkAddrList } from '@/utils'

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
    data: props.value.phoneStr,
    success: function (res) {
    }
  })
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