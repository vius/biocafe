<template>
  <nut-searchbar
    placeholder="搜索项目"
    v-model="query.name"
    background="transparent"
    class="px-3"
    input-background="#fff"
    @search="handleRefresh"
    :focus-style="{ border: '1px solid #5C92FF' }"
  >
    <template #leftin>
      <Search name="search2" size="14" />
    </template>
  </nut-searchbar>
  <CategoryNav class="v2-theme" v-model="query.cateId" @change="changeCate" />
  <ListComponent
    enable-flex
    :list-data="items"
    :is-refreshing="isRefreshing"
    :is-loading-more="isLoadingMore"
    :has-no-more="noMoreData"
    @refresh="handleRefresh(true)"
    @loadmore="handleLoadMore"
    :containerHeight="172"
    class="flex-1"
  >
    <section class="flex flex-wrap gap-y-2 px-3 justify-center">
      <CardItem :item="item" v-for="item in items" :key="item.id" />
      <Empty v-if="items.length === 0" />
    </section>
  </ListComponent>
</template>

<script setup>
import { ref, computed, h } from "vue";
import { Search } from "@nutui/icons-vue-taro";
import CategoryNav from "./components/CategoryNav.vue";
import CardItem from "./components/CardItem.vue";
import ListComponent from "@/components/list/index.vue";
import Empty from "@/components/empty/index.vue";
import { useList } from "@/hooks/useList";
import Taro, { eventCenter, getCurrentInstance } from "@tarojs/taro";

const name = ref("");
const cateId = ref("");
const query = reactive({
  name: "",
  cateId: 0,
});
const changeCate = (cateId) => {
  query.cateId = cateId;
  handleRefresh();
};
const {
  items,
  handleRefresh,
  handleLoadMore,
  noMoreData,
  isRefreshing,
  isLoadingMore,
} = useList("projectList", query);
eventCenter.on(getCurrentInstance().router.onShow, () => {
  handleRefresh();
});
onUnmounted(() => {
  eventCenter.off(getCurrentInstance().router.onShow);
});
</script>
<style></style>
