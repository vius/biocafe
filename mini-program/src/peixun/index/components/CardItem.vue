<template>
  <view
    class="rounded-lg overflow-hidden shadow-none w-full bg-white flex p-3"
    @click="handleItemClick"
  >
    <view
      class="w-[98px] h-[98px] flex-shrink-0 flex items-center justify-center bg-gray-100 rounded"
    >
      <image :src="data.image" mode="widthFix" class="w-full" />
    </view>
    <view class="ml-3 flex-1 overflow-hidden">
      <view class="text-base font-medium text-gray-900 truncate">{{
        data.name
      }}</view>
      <view class="text-sm text-gray-500 line-clamp-2 h-10 leading-5 mt-2">{{
        data.description
      }}</view>
      <view
        class="mt-2 flex items-center justify-between text-xs text-gray-600"
      >
        <view class="flex items-center">
          <img class="w-3 h-3 mr-1" :src="LocationPng" />
          <text class="">{{ data.location }}</text>
        </view>
        <text class="text-gray-500">{{ data.studentCount }}人已学习</text>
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
  image: props.item.headPics ? props.item.headPics[0] : "",
  name: props.item.title || "",
  description: props.item.content || "",
  location: props.item.cityText || "",
  studentCount: props.item.initRegNum || 0,
}));

// Navigate to detail page with item id
const handleItemClick = () => {
  if (props.item.id) {
    Taro.navigateTo({
      url: `/peixun/detail/index?id=${props.item.id}`,
    });
  }
};
</script>
