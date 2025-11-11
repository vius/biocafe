<template>
  <div class="w-[355px] h-[135px] bg-[#EEF6F7] even:bg-[#EEF7EF] box-border mt-3  rounded-xl  flex p-3 py-[13px]">
    <div class="flex-1 overflow-hidden">
      <h1 class="text-base font-bold text-gray-800 mb-2.5 leading-4 line-clamp-1">
        {{ props.value.gangweiName }}
      </h1>
      <p class="text-sm text-[#666666] mb-1 flex flex-nowrap">
        <span class="text-ellipsis mr-2 text-sm leading-4 line-clamp-1">{{ props.value.zhiweiDesc }}</span>
        <span class="view-btn flex-shrink-0 leading-4" @click="showGangweiDialog()">查看详情</span>
      </p>
      <div class="title-4 leading-5 font-normal line-clamp-1">
        招聘单位:{{ props.value.companyName }}
      </div>
      <div class="title-4 leading-5 font-normal line-clamp-1">
        工作地点: {{ props.value.workAddrList ? props.value.workAddrList.map(item => item.cityName).join('、') : '--' }}
      </div>
      <div class="title-5">
        更新时间: {{ timeFormat(props.value.updateAt) }}
      </div>
    </div>
    <div class="w-[104px] flex-shrink-0 flex flex-col justify-between pb-1">
      <span class='title-6 text-right'>{{ props.value.gangweiType }}</span>
      <span class="lianxi-btn" @click="showLianxiDialog()">获取联系方式</span>
    </div>
  </div>
  <nut-dialog teleport="#app" title="岗位描述" v-model:visible="showGangweiInfo" no-cancel-btn>
    <scroll-view :scroll-y="true" class="max-h-[230px] overflow-auto">
      <div class="leading-4 mb-2 text-left text-sm">
        <p class='text-gray-800 mb-1.5 text-sm'>岗位职责:</p>
        <p class="text-sm">{{ props.value.zhiweiDesc }}</p>
      </div>
      <div class="leading-4 mt-1  text-left text-sm">
        <p class='text-gray-800 mb-1.5 text-sm'>任职要求:</p>
        <p class="text-sm">{{ props.value.renzhiDesc }}</p>
      </div>
    </scroll-view>
  </nut-dialog>
  <nut-dialog teleport="#app" title="联系信息" v-model:visible="showLianxiInfo" ok-text="复制" @ok="copy">
    <p class="flex gap-2 leading-4 mb-2 text-sm">
      <span>联系人:</span>
      <span>{{ props.value.lianxiren }}</span>
    </p>
    <p class="flex gap-2 leading-4 text-sm">
      <span>联系方式:</span>
      <span>{{ props.value.contackNumber }}</span>
    </p>
  </nut-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { timeFormat } from '@/utils'
import { setClipboardData } from '@tarojs/taro'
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
    data: props.value.contackNumber,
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
  padding: 8px 13px;
  text-align: center;
  font-size: 11px;
}
</style>