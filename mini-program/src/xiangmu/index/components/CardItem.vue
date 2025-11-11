<template>
  <view
    class="rounded overflow-hidden shadow-none w-full bg-white p-3"
    @click="handleItemClick"
  >
    <view class="mb-2 flex items-center">
      <nut-tag
        size="12"
        type="primary"
        :color="data.shopId ? '#EBF5FF' : '#EBFFFD'"
        :text-color="data.shopId ? '#3F72FF' : '#00AD9F'"
        class="float-left mr-1.5"
        >{{ data.shopId ? "企业" : "个人" }}</nut-tag
      >
      <view class="text-base font-medium text-gray-800 truncate">{{
        data.title
      }}</view>
    </view>
    <view class="text-sm text-[#666] line-clamp-2 mb-2">{{
      data.content
    }}</view>
    <view class="flex justify-between items-center text-[#99A2B2]">
      <text>{{ data.shopName }}</text>
      <text>{{ timeFormat(data.updateTime || data.createTime) }}</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";
import { timeFormat } from "@/utils";
import { gotoProjectDetailPage } from "@/hooks/navigate";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});
const handleItemClick = () => {
  gotoProjectDetailPage(props.item.id);
};
const data = computed(() => props.item || {});
</script>
