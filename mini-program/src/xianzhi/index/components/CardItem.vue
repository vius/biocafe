<template>
  <view
    class="rounded overflow-hidden shadow-none w-full bg-white"
    @click="handleItemClick"
  >
    <section
      class="w-full h-[150px] flex justify-center items-center bg-gray-200"
    >
      <img :src="data.image" class="h-full rounded" mode="aspectFit" />
    </section>
    <view class="p-3">
      <view class="flex gap-1">
        <nut-tag
          size="12"
          type="primary"
          :color="data.shopId ? '#EBF5FF' : '#EBFFFD'"
          :text-color="data.shopId ? '#3F72FF' : '#00AD9F'"
          class="flex-shrink-0"
          >{{ data.shopId ? "企业" : "个人" }}</nut-tag
        >
        <view
          class="flex-1 text-sm font-medium text-gray-800 line-clamp-1 text-ellipsis overflow-hidden"
          >{{ data.title || data.content }}</view
        >
      </view>
      <view class="mt-2 flex items-center justify-between gap-y-1">
        <text class="text-sm font-bold text-[#192234]">¥{{ data.price }}</text>
        <text class="text-xs text-[#737B8C]" v-if="data.shopName">{{
          data.shopName
        }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import Taro from "@tarojs/taro";
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});
const data = computed(() => {
  const { item } = props;
  return {
    ...item,
    image: item.pics.length ? item.pics[0] : "",
  };
});
const handleItemClick = () => {
  Taro.navigateTo({
    url: `/xianzhi/detail/index?id=${props.item.id}`,
  });
};
</script>

<style></style>
