<template>
  <section class="flex-1 flex flex-col h-full">
    <ListComponent
      enable-flex
      :list-data="items"
      :is-refreshing="isRefreshing"
      @refresh="handleRefresh(true)"
      :is-loading-more="isLoadingMore"
      :has-no-more="noMoreData"
      @loadmore="handleLoadMore"
      :containerHeight="200"
      class="flex-1"
    >
      <section class="flex flex-col gap-y-2 py-2 px-3">
        <section
          class="w-full bg-white rounded-lg overflow-hidden p-3 box-border"
          v-for="item in items"
          :key="item.id"
        >
          <view class="text-base font-medium text-gray-800 truncate">{{
            item.title
          }}</view>
          <view class="text-sm text-[#192234] line-clamp-2 my-2 leading-5">{{
            item.content
          }}</view>
          <text class="text-[#99A2B2] text-xs"
            >{{ timeFormat(item.updateTime || item.createTime) }} 更新</text
          >
          <section class="flex justify-between mt-3">
            <section
              class="btn-default !bg-transparent !pl-0"
              @click="handleDelete(item)"
            >
              删除
            </section>
            <section class="flex">
              <section
                v-if="props.status === 1"
                class="btn-default mr-2"
                @click="handleEdit(item)"
              >
                修改
              </section>
              <section
                v-if="props.status === 1"
                class="btn-default"
                @click="handleUnpublish(item)"
              >
                下架
              </section>
              <section
                v-if="props.status === 2"
                class="btn-default"
                @click="handleRepublish(item)"
              >
                重新上架
              </section>
            </section>
          </section>
        </section>
        <Empty v-if="items.length === 0" />
      </section>
    </ListComponent>
    <!-- 确认对话框组件 -->
    <ConfirmDialog
      v-model:visible="deleteDialogVisible"
      title="确定要删除吗？"
      content="商品删除之后。在小程序不展示；且无法恢复"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />

    <ConfirmDialog
      v-model:visible="unpublishDialogVisible"
      title="确定要下架吗？"
      content="商品下架之后，在小程序不展示，可以重新上架"
      @confirm="confirmUnpublish"
      @cancel="cancelUnpublish"
    />
  </section>
</template>
<script setup>
import { ref, computed, onMounted } from "vue";
import Taro, { eventCenter, getCurrentInstance } from "@tarojs/taro";
import ListComponent from "@/components/list/index.vue";
import ConfirmDialog from "@/components/confirm-dialog/index.vue";
import request from "@/utils/request";
import Empty from "@/components/empty/index.vue";
import { useList } from "@/hooks/useList";
import { timeFormat } from "@/utils";
import { gotoProjectPublishPage } from "@/hooks/navigate";

const props = defineProps({
  status: {
    type: Number,
    default: 1,
  },
});
const {
  items,
  handleRefresh,
  handleLoadMore,
  noMoreData,
  isRefreshing,
  isLoadingMore,
} = useList("myProjectList", {
  status: props.status,
});
eventCenter.on(getCurrentInstance().router.onShow, () => {
  handleRefresh();
});
onUnmounted(() => {
  eventCenter.off(getCurrentInstance().router.onShow);
});
const deleteDialogVisible = ref(false);
const unpublishDialogVisible = ref(false);
const currentItem = ref(null);
// Action handlers
const handleDelete = (item) => {
  currentItem.value = item;
  deleteDialogVisible.value = true;
};

const confirmDelete = async () => {
  if (!currentItem.value) return;
  await request({
    url: "delProject",
    method: "POST",
    data: {
      id: currentItem.value.id,
    },
  });
  currentItem.value = null;
  deleteDialogVisible.value = false;
  handleRefresh();
};

const cancelDelete = () => {
  currentItem.value = null;
  deleteDialogVisible.value = false;
};

const handleEdit = (item) => {
  gotoProjectPublishPage(item.id);
};

const handleUnpublish = (item) => {
  currentItem.value = item;
  unpublishDialogVisible.value = true;
};

const confirmUnpublish = async () => {
  if (!currentItem.value) return;
  await request({
    url: "updateProjectStatus",
    method: "POST",
    data: {
      id: currentItem.value.id,
      status: 2,
    },
  });
  currentItem.value = null;
  unpublishDialogVisible.value = false;
  handleRefresh();
};

const cancelUnpublish = () => {
  currentItem.value = null;
  unpublishDialogVisible.value = false;
};

const handleRepublish = async (item) => {
  await request({
    url: "updateProjectStatus",
    method: "POST",
    data: {
      id: item.id,
      status: 1,
    },
  });
  handleRefresh();
};
</script>
