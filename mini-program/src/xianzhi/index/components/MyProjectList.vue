<template>
  <section class="flex-1 flex flex-col h-full">
    <ListComponent
      enable-flex
      :list-data="items"
      :is-refreshing="isRefreshing"
      :is-loading-more="isLoadingMore"
      :has-no-more="noMoreData"
      @refresh="handleRefresh(true)"
      @loadmore="handleLoadMore"
      :containerHeight="135"
    >
      <section class="flex flex-col gap-y-2 px-3 py-2">
        <section
          class="w-full bg-white rounded-lg overflow-hidden"
          v-for="item in items"
          :key="item.id"
        >
          <div class="flex p-3" @click="gotoDetailPage(item)">
            <img
              :src="item.pics ? item.pics[0] : ''"
              class="w-[78px] h-[78px] rounded-md object-cover"
            />
            <div class="flex-1 ml-3 flex flex-col justify-between">
              <div class="text-base font-medium text-gray-800">
                {{ item.title || item.content }}
              </div>
              <div class="text-xs text-gray-400">
                <div class="text-sm flex text-[#192234] items-center">
                  ¥
                  <span class="text-lg font-extrabold">{{ item.price }}</span>
                </div>
                <p>{{ timeFormat(item.updateTime || item.createTime) }}更新</p>
              </div>
            </div>
          </div>
          <div class="flex justify-between items-center p-2">
            <section
              class="btn-action !bg-transparent"
              @click="handleDelete(item)"
            >
              删除
            </section>
            <section class="flex">
              <section
                class="btn-action mr-2"
                @click="handleEdit(item)"
                v-if="props.status === 1"
              >
                修改
              </section>
              <section
                class="btn-action"
                @click="handleUnpublish(item)"
                v-if="props.status === 1"
              >
                下架
              </section>
              <section
                class="btn-action"
                @click="handleRepublish(item)"
                v-if="props.status === 2"
              >
                重新上架
              </section>
            </section>
          </div>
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
} = useList("myIdleList", {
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
const handleDelete = (item) => {
  currentItem.value = item;
  deleteDialogVisible.value = true;
};
const confirmDelete = () => {
  if (!currentItem.value) return;
  request({
    url: "delIdle",
    method: "POST",
    data: {
      id: currentItem.value.id,
    },
  }).then(() => {
    handleRefresh();
  });
};

const cancelDelete = () => {
  currentItem.value = null;
  deleteDialogVisible.value = false;
};

const handleEdit = (item) => {
  Taro.navigateTo({
    url: `/xianzhi/publish/index?id=${item.id}`,
  });
};

const handleUnpublish = (item) => {
  currentItem.value = item;
  unpublishDialogVisible.value = true;
};

const confirmUnpublish = () => {
  if (!currentItem.value) return;
  request({
    url: "updateIdleStatus",
    method: "POST",
    data: {
      id: currentItem.value.id,
      status: 2,
    },
  }).then(() => {
    unpublishDialogVisible.value = false;
    handleRefresh();
  });
};

const cancelUnpublish = () => {
  currentItem.value = null;
  unpublishDialogVisible.value = false;
};

const handleRepublish = (item) => {
  request({
    url: "updateIdleStatus",
    method: "POST",
    data: {
      id: item.id,
      status: 1,
    },
  }).then(() => {
    unpublishDialogVisible.value = false;
    handleRefresh();
  });
};

const gotoDetailPage = (item) => {
  Taro.navigateTo({
    url: `/xianzhi/detail/index?id=${item.id}`,
  });
};
</script>
