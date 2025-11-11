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
        <nut-tag type="success" plain> {{ props.value.statusStr }} </nut-tag>
      </span>
      <section>
        <span class="lianxi-btn mb-1.5" @click="changeItemStatus">{{ props.value.status === 10 ? '停止' : '继续' }}求职</span>
        <span class="lianxi-btn" @click="gotoQiuZhiPage(props.value.qiuzhiId)">查看详情</span>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { setClipboardData } from '@tarojs/taro'
import { timeFormat, getNamesFromHangList, getNamesFromWorkAddrList } from '@/utils'
import { gotoQiuZhiPage } from '@/hooks/navigate'
import request from '@/utils/request'

const props = defineProps(['value'])
const emits = defineEmits('refreshlist')
const changeItemStatus = async () => {
  const status = props.value.status
  await request({
    url: 'uodateQiuzhiStatus',
    method: 'POST',
    data: {
      qiuzhiId: props.value.qiuzhiId,
      status: status === 10 ? 20 : 10
    }
  })
  showToast({
    title: '操作成功!',
    icon: 'success'
  })
  emits('refreshlist')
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