<template>
  <nut-popup
    v-model:visible="isVisible"
    position="bottom"
    class="w-fullrounded-t-lg flex flex-col"
    close-on-click-overlay
  >
    <section class="h-full flex flex-col overflow-hidden">
      <view
        class="flex justify-end items-center px-4 py-4 border-b border-gray-100 relative shrink-0"
      >
        <text
          class="absolute left-0 right-0 mx-auto text-center font-medium text-base pointer-events-none"
          >选择项目分类</text
        >
        <Close size="12" @click="handleClose" />
      </view>
      <scroll-view
        :scroll-y="true"
        class="w-full bg-white overflow-auto max-h-[60vh] min-h-[280px] px-4 box-border mt-4"
      >
        <view
          v-for="(item, index) in list"
          :key="item.id"
          class="px-3 py-3 mb-2 text-[13px] border border-solid border-[#FAFAFA] text-center text-black bg-[#FAFAFA] rounded leading-5"
          :class="{
            '!text-[#5C92FF]  !border-[#5C92FF]': item.id === props.id,
          }"
          @click="handleSelect(item)"
        >
          {{ item.value }}
        </view>
      </scroll-view>
    </section>
  </nut-popup>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import Taro from "@tarojs/taro";
import { Close } from "@nutui/icons-vue-taro";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  id: {
    type: Boolean,
    default: false,
  },
  list: {
    type: Array,
    default: () => [],
  },
});
const emit = defineEmits(["update:visible", "confirm"]);
const list = computed(() => props.list || []);
const isVisible = computed({
  get: () => props.visible,
  set: (val) => emit("update:visible", val),
});
// 关闭弹窗
const handleClose = () => {
  isVisible.value = false;
};
// 一级分类点击
const handleSelect = (item) => {
  emit("confirm", {
    id: item.id,
    value: item.value,
  });
  handleClose();
};
</script>
