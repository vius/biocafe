<template>
  <section class="flex flex-col h-full">
    <CategoryNav
      class="px-3 v2-theme"
      @change="changeQuery"
      :showNumsItem="props.space !== 'openwork'"
    />
    <ListComponent
      :container-height="400"
      enable-flex
      :list-data="items"
      :is-refreshing="isRefreshing"
      :is-loading-more="isLoadingMore"
      :has-no-more="noMoreData"
      @refresh="handleRefresh(true)"
      @loadmore="handleLoadMore"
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
import CategoryNav from "./CategoryNav.vue";
import CardItem from "./CardItem.vue";
import ListComponent from "@/components/list/index.vue";
import Empty from "@/components/empty/index.vue";
import { useList } from "@/hooks/useList";
const props = defineProps({
  space: {
    type: String,
    default: "room",
  },
});
console.log("props", props.space);
const query = reactive({
  area: "",
  nums: "",
  space: props.space,
});
const {
  items,
  handleRefresh,
  handleLoadMore,
  noMoreData,
  isRefreshing,
  isLoadingMore,
} = useList("roomList", query);

const changeQuery = (data) => {
  Object.assign(query, data);
  handleRefresh();
};
</script>
<style></style>
