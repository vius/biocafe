<template>
  <section class="flex flex-col v2-theme h-screen py-3 pb-2 box-border">
    <ListComponent
      enable-flex
      :list-data="items"
      :is-refreshing="isRefreshing"
      :is-loading-more="isLoadingMore"
      :has-no-more="noMoreData"
      @refresh="handleRefresh(true)"
      @loadmore="handleLoadMore"
      :containerHeight="36"
      class="flex-1"
    >
      <section class="flex flex-wrap gap-y-2 px-3 justify-center">
        <CardItem :item="item" v-for="item in items" :key="item.id" />
        <Empty v-if="items.length === 0" />
      </section>
    </ListComponent>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import CardItem from "./components/CardItem.vue";
import ListComponent from "@/components/list/index.vue";
import Empty from "@/components/empty/index.vue";
import { useList } from "@/hooks/useList";
const {
  items,
  handleRefresh,
  handleLoadMore,
  noMoreData,
  isRefreshing,
  isLoadingMore,
} = useList("myCourseList", {});
</script>
<style></style>
