<template>
  <view
    class="rounded-lg overflow-hidden shadow-none w-full bg-white flex p-3"
    @click="handleItemClick"
  >
    <view
      class="w-[98px] h-[98px] flex-shrink-0 flex items-center justify-center bg-gray-100 rounded"
    >
      <image :src="data.headPics" mode="widthFix" class="w-full rounded" />
    </view>
    <view class="ml-3 flex-1 overflow-hidden">
      <view class="flex items-center justify-between">
        <view class="text-base font-medium text-gray-900 truncate">{{
          data.name
        }}</view>
        <view
          class="text-xs text-gray-500 line-clamp-1 h-5 leading-5"
          :class="{
            'text-red-500': data.payStatus === 1,
          }"
        >
          {{ data.payStatusText }}
        </view>
      </view>
      <view class="text-xs text-gray-500 line-clamp-2 h-8 leading-4 mt-1">
        场次：{{ timeFormat(data.sessionStartTime) }} -
        {{ timeFormat(data.sessionStopTime) }}
      </view>
      <view class="text-xs text-gray-500 line-clamp-1 h-5 leading-5">
        地点：{{ data.address }}
      </view>
      <view class="text-xs text-gray-500 line-clamp-1 h-5 leading-5">
        报名时间：{{ timeFormat(data.createTime) }}
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";
import Taro from "@tarojs/taro";
import { timeFormat } from "@/utils";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const data = computed(() => ({
  image: props.item.pics ? props.item.pics[0] : "",
  name: props.item.title || "",
  location: props.item.cityText || "",
  ...props.item,
}));
const handleItemClick = () => {
  const id = props.item?.courseId;
  if (id) {
    Taro.navigateTo({
      url: `/peixun/detail/index?id=${id}`,
    });
  }
};
</script>
