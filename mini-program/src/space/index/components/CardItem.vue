<template>
  <view
    class="rounded-lg overflow-hidden shadow-none w-full bg-white flex flex-col"
    @click="handleItemClick"
  >
    <image :src="data.image" mode="widthFix" class="w-full rounded" />
    <view class="overflow-hidden p-3 flex flex-col gap-2">
      <view class="text-base font-medium text-gray-900 truncate">{{
        data.name
      }}</view>
      <view class="flex items-center">
        <img class="w-3 h-3 mr-1" :src="LocationPng" />
        <text class="">{{ data.roomManageInfo?.address }}</text>
      </view>
      <view class="text-sm text-black line-clamp-1 h-6">
        <text class="font-bold text-[13px]">¥{{ data.price }}/小时</text>
        <text class="text-[#737B8C] ml-2 text-xs"
          >可容纳{{ data.numsName }}</text
        >
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";
import LocationPng from "@/images/location-gray.png";
import Taro from "@tarojs/taro";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const data = computed(() => ({
  image: props.item.pic ? props.item.pic.split(",")[0] : "",
  name: props.item.name || "",
  ...props.item,
}));

// Navigate to detail page with item id
const handleItemClick = () => {
  if (props.item.id) {
    Taro.navigateTo({
      url: `/space/detail/index?id=${props.item.id}`,
    });
  }
};
</script>
