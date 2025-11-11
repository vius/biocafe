<template>
  <section class="flex flex-col v2-theme h-screen pb-20 box-border">
    <CategoryNav class="px-3 v2-theme" v-model="query.cateId" @change="changeQuery" />
    <ListComponent enable-flex :list-data="items" :is-refreshing="isRefreshing" :is-loading-more="isLoadingMore"
      :has-no-more="noMoreData" @refresh="handleRefresh(true)" @loadmore="handleLoadMore" :containerHeight="110"
      class="flex-1">
      <section class="flex flex-wrap gap-y-2 px-3 justify-center">
        <CardItem :item="item" v-for="item in items" :key="item.id" />
        <Empty v-if="items.length === 0" />
      </section>
    </ListComponent>
    <div class="fixed bottom-0 left-0 right-0 p-3 pb-6 bg-white border-t">
      <div class="w-full bg-[#F0F7FF] text-[#3F72FF] py-2 rounded-lg text-base text-center" @click="handleClick">
        查看已报名课程
      </div>
      <div class="w-full text-[#F0F7FF] bg-[#3F72FF] py-2 rounded-lg text-base text-center mt-3"
        @click="gotoCertificateQueryPage">
        证书查询
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, h } from "vue";
import { Search } from "@nutui/icons-vue-taro";
import CategoryNav from "./components/CategoryNav.vue";
import CardItem from "./components/CardItem.vue";
import ListComponent from "@/components/list/index.vue";
import Empty from "@/components/empty/index.vue";
import { useList } from "@/hooks/useList";
import Taro from "@tarojs/taro";
import { useUserState } from "@/hooks/useUserState";
import { gotoCertificateQueryPage } from "@/hooks/navigate";

const name = ref("");
const cateId = ref("");
const query = reactive({
  cityId: 0,
  cateId: 0,
});
const changeQuery = (data) => {
  Object.assign(query, data);
  handleRefresh();
};
const {
  items,
  handleRefresh,
  handleLoadMore,
  noMoreData,
  isRefreshing,
  isLoadingMore,
} = useList("courseList", query);
const { isLogin } = useUserState();

const handleClick = () => {
  // 是否登录
  if (!isLogin.value) {
    Taro.showToast({
      title: "请先登录",
      icon: "error",
    });
    return;
  }
  Taro.navigateTo({
    url: "/peixun/mylist/index",
  });
};
</script>
<style></style>
