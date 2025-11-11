<template>
  <section class="flex-1 flex flex-col my-xianzhi-page-container">
    <nut-searchbar
      placeholder="搜索闲置"
      v-model="query.name"
      @search="handleRefresh"
      background="transparent"
      class="px-3"
      input-background="#fff"
      :focus-style="{ border: '1px solid #5C92FF' }"
    >
      <template #leftin>
        <Search name="search2" size="14" />
      </template>
    </nut-searchbar>
    <CategoryNav class="px-3" @change="changeCate" />
    <ListComponent
      enable-flex
      :list-data="items"
      :is-refreshing="isRefreshing"
      :is-loading-more="isLoadingMore"
      :has-no-more="noMoreData"
      @refresh="handleRefresh(true)"
      @loadmore="handleLoadMore"
      :containerHeight="180"
    >
      <section class="flex flex-wrap gap-y-2 px-3">
        <section
          class="w-1/2 pl-0 pr-1 even:pl-1 even:pr-0 box-border"
          v-for="item in items"
          :key="item.id"
        >
          <CardItem :item="item" />
        </section>
        <Empty v-if="items.length === 0" />
      </section>
    </ListComponent>
  </section>
</template>

<script setup>
import { ref, computed, provide } from "vue";
import { Search } from "@nutui/icons-vue-taro";
import CategoryNav from "./components/CategoryNav.vue";
import CardItem from "./components/CardItem.vue";
import Empty from "@/components/empty/index.vue";
import { useList } from "@/hooks/useList";
import ListComponent from "@/components/list/index.vue";
import { eventCenter, getCurrentInstance } from "@tarojs/taro";

const query = reactive({
  name: "",
  cateId: [],
});
const changeCate = (cateId) => {
  query.cateId = cateId;
  handleRefresh();
};
provide("containerHeight", 180);
const {
  items,
  handleRefresh,
  handleLoadMore,
  noMoreData,
  isRefreshing,
  isLoadingMore,
} = useList("idleList", query);
eventCenter.on(getCurrentInstance().router.onShow, () => {
  handleRefresh();
});
onUnmounted(() => {
  eventCenter.off(getCurrentInstance().router.onShow);
});
</script>
<style></style>
