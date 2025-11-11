<template>
  <div class="w-[355px] h-[126px] bg-white box-border mt-2  rounded-xl  flex p-3 py-[13px]">
    <div class="flex-1 pr-4 overflow-hidden flex flex-col justify-between">
      <section>
        <TextEllipsis class="text-base font-bold text-gray-800 mb-1.5 leading-4">
          {{ props.value.title }}
        </TextEllipsis>
        <p class="text-[13px] text-gray-600 mb-2 leading-4 max-h-8 !line-clamp-2">
          {{ props.value.detail }}
        </p>

        <TextEllipsis class="flex flex-nowrap gap-2 mb-2 overflow-auto" v-if="lableList.length">
          <span v-for="tag in lableList" :key="tag" @click="(e) => { tagClick(e, tag) }"
            class="bg-[rgba(74, 196, 208, 0.10)] text-[#4AC4D0] rounded-xl text-[12px]"
            :class="{ isTagMode: isTagMode }">
            #{{ tag }}
          </span>
        </TextEllipsis>
      </section>
      <TextEllipsis class="text-gray-400 text-[11px]">
        更新时间： {{ timeFormat(props.value.updateTime) }}
      </TextEllipsis>
    </div>

    <div class="w-[112px] h-[100px] flex-shrink-0">
      <img :src="props.value.pic" class="w-full h-full object-cover rounded-lg" />
    </div>
  </div>
</template>

<script setup>
import { gotoArticlePage } from '@/hooks/navigate'
import { timeFormat } from '@/utils'
import TextEllipsis from '@/components/text-ellipsis/index.vue'
import { useRouter } from '@tarojs/taro'
const { params = {} } = useRouter()
const isTagMode = !!params.tag
const props = defineProps(['value'])
const lableList = (props.value.label.split(',') || []).filter((item) => item)
const tagClick = (e, tag) => {
  if (isTagMode) {
    return
  }
  e.stopPropagation();
  gotoArticlePage(tag)
}
</script>
<style>
.isTagMode {
  color: #343434;
}
</style>