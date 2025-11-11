<script setup>
import { ref } from "vue";
import { IconFont } from "@nutui/icons-vue-taro";
import CategorySelector from "@/components/category-selector/index.vue";
import request from "@/utils/request";

const emit = defineEmits(["change"]);
const isCategorySelectorVisible = ref(false);
const categories = ref([]);
const firstLevelId = ref(null);
const thirdLevelId = ref(null);
const data = ref(new Map());
const clearSelected = () => {
  data.value.clear();
  emit("change", []);
};
const isSelectedAll = computed(() => {
  return data.value.size === 0;
});
const handleCategoryConfirm = (selected) => {
  if (selected.thirdLevelId) {
    data.value.set(selected.firstLevelId, {
      thirdLevelId: selected.thirdLevelId,
      thirdLevelName: selected.thirdLevelName,
    });
  } else {
    data.value.delete(selected.firstLevelId);
  }
  const res = [];
  data.value.forEach((value, key) => {
    res.push(value.thirdLevelId);
  });
  emit("change", res);
};

const showCategorySelector = (id) => {
  isCategorySelectorVisible.value = true;
  firstLevelId.value = id;
  thirdLevelId.value = data.value.get(id)?.thirdLevelId || null;
};
const isSelectedFirstLevel = (id) => {
  return data.value.has(id);
};
const getCategoreName = (category) => {
  const { id, value } = category;
  const info = data.value.get(id);
  return info ? info.thirdLevelName : value;
};
// 获取分类数据（三级结构）
const fetchCategories = async () => {
  request({
    url: "getBaseInfoList",
    data: {
      name: "ProductCate",
    },
  })
    .then((res) => {
      categories.value = res.list;
    })
    .catch((err) => console.log("Oh, error", err));
};
fetchCategories();
</script>

<template>
  <div class="category-container flex text-sm justify-center items-center">
    <div
      class="category-item flex-shrink-0 border-0 border-r border-solid border-r-[#D8D8D8] h-2"
      @click="clearSelected()"
      :class="{ active: isSelectedAll }"
    >
      全部
    </div>
    <!-- <nut-divider class="w-[1px] bg-gray-300" /> -->
    <div class="flex-1 overflow-auto category-nav">
      <div
        v-for="category in categories"
        :key="category.id"
        class="category-item"
        :class="{
          'text-back': firstLevelId === category.id,
          '!text-[#3F72FF]': isSelectedFirstLevel(category.id),
        }"
        @click="showCategorySelector(category.id)"
      >
        <view class="mr-1">{{ getCategoreName(category) }}</view>
        <IconFont name="rect-down" size="10"></IconFont>
      </div>
    </div>
    <CategorySelector
      v-if="isCategorySelectorVisible"
      v-model:visible="isCategorySelectorVisible"
      :categories="categories"
      :firstLevelId="firstLevelId"
      :thirdLevelId="thirdLevelId"
      @confirm="handleCategoryConfirm"
    />
  </div>
</template>

<style lang="less">
.category-nav {
  padding: 8px;
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
  /* Firefox */
  -ms-overflow-style: none;
  /* IE and Edge */
  white-space: nowrap;
  padding: 8px 0;
  position: relative;
}

.category-nav::-webkit-scrollbar {
  display: none;
  /* Chrome, Safari, Opera */
}

.category-item {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  margin-right: 8px;
  font-size: 13px !important;
  color: #333;
  position: relative;
  cursor: pointer;
}

.category-item.active {
  font-weight: bold;
  position: relative;
}

.dropdown-icon {
  margin-left: 2px;
  display: inline-flex;
  align-items: center;
}
</style>
