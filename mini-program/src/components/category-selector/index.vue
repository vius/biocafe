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
          >选择商品分类</text
        >
        <Close size="12" @click="handleClose" />
      </view>
      <view class="flex flex-1 overflow-hidden max-h-[70vh]">
        <!-- 左侧一级分类 -->
        <scroll-view
          :scroll-y="true"
          class="w-[30%] bg-white overflow-auto h-[50vh] border-0 border-r border-solid border-r-[#EBECEE]"
        >
          <view
            v-for="(item, index) in categories"
            :key="item.id"
            class="px-4 py-2.5 text-sm text-left text-[#737B8C] bg-white cursor-pointer"
            :class="{
              'font-bold text-black text-sm !bg-[#F0F7FF]':
                item.id === firstLevelId,
            }"
            @click="handleCategoryClick(item.id)"
          >
            {{ item.value }}
          </view>
        </scroll-view>
        <!-- 右侧二级+三级分类 -->
        <view class="flex-1 flex flex-col h-full py-2.5 overflow-hidden">
          <!-- 三级分类瀑布流 -->
          <scroll-view
            :scroll-y="true"
            class="h-[50vh] overflow-auto box-border w-full"
          >
            <view
              v-for="(sub, subIdx) in currentSubCategories"
              :key="sub.id"
              class="py-2 px-4 mx-1 rounded text-sm cursor-pointer"
            >
              <view class="font-medium text-[#192234] text-sm mb-3">{{
                sub.value
              }}</view>
              <view class="flex flex-wrap gap-2">
                <view
                  v-for="(third, thirdIdx) in sub.children"
                  :key="third.id"
                  class="text-center text-xs p-3 py-2 bg-[#F9FAFB] text-black rounded cursor-pointer flex-shrink-0"
                  :class="{ '!bg-[#5C92FF] !text-white': isSelected(third) }"
                  @click="handleThirdCategoryClick(third)"
                >
                  {{ third.value }}
                </view>
              </view>
            </view>
          </scroll-view>
        </view>
      </view>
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
  multiple: {
    type: Boolean,
    default: false,
  },
  firstLevelId: {
    type: [Number, String],
    default: null,
  },
  thirdLevelId: {
    type: [Number, String],
    default: null,
  },
  categories: {
    type: Array,
    default: () => [],
  },
});
const emit = defineEmits(["update:visible", "confirm", "categorySelected"]);
const categories = computed(() => props.categories || []);
const isVisible = computed({
  get: () => props.visible,
  set: (val) => emit("update:visible", val),
});
const firstLevelId = ref(props.firstLevelId); // 一级分类ID
const thirdLevelId = ref(props.thirdLevelId);
// 当前选中的一级分类索引
const currentCategoryIndex = computed(() => {
  if (!firstLevelId.value || categories.value.length === 0) return 0;
  const index = categories.value.findIndex(
    (item) => item.id === firstLevelId.value
  );
  return index >= 0 ? index : 0;
});

// 当前一级下所有二级分类
const currentSubCategories = computed(() => {
  if (categories.value.length === 0) return [];
  return categories.value[currentCategoryIndex.value]?.children || [];
});

// 一级分类点击
const handleCategoryClick = (id) => {
  firstLevelId.value = id;
};
// 三级分类点击
const handleThirdCategoryClick = (third) => {
  // 检查是否点击的是当前已选中的三级分类
  if (third.id === thirdLevelId.value) {
    // 如果是，则取消选中
    thirdLevelId.value = null;
    emit("confirm", {
      firstLevelId: firstLevelId.value,
      thirdLevelId: null,
      thirdLevelName: null,
    });
  } else {
    // 否则，选中新的三级分类
    thirdLevelId.value = third.id;
    emit("confirm", {
      firstLevelId: firstLevelId.value,
      thirdLevelId: third.id,
      thirdLevelName: third.value,
    });
  }
  // 关闭弹窗
  isVisible.value = false;
};
// 是否选中
const isSelected = (third) => {
  return third.id === thirdLevelId.value;
};

// 关闭弹窗
const handleClose = () => {
  isVisible.value = false;
};
</script>
