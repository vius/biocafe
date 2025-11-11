<template>
  <nut-popup
    v-model:visible="show"
    position="bottom"
    @clickCloseIcon="close()"
    round
    @click-overlay="close()"
  >
    <section
      class="min-h-[50vh] max-h-[65vh] flex flex-col overflow-hidden text-gray-900 rounded-t-[12px] p-2"
    >
      <section class="w-full">
        <nut-searchbar
          v-model="keyword"
          @search="search"
          clearable
          placeholder="请输入公司名称"
          @clear="getData"
        >
          <template #leftin>
            <Search2 />
          </template>
          <template #rightout>
            <span @click="getData()" class="text-blue-400 text-sm">搜索</span>
          </template>
        </nut-searchbar>
      </section>
      <section class="flex-1 overflow-auto items-center" v-if="columns.length">
        <p
          v-for="item in columns"
          :key="item.id"
          @click="confirm(item)"
          class="py-2 text-center border-0 border-b border-gray-200 border-solid w-full"
        >
          {{ item.value }}
        </p>
      </section>
      <nut-empty v-else description="暂无数据"></nut-empty>
    </section>
  </nut-popup>
</template>

<script setup>
import { reactive, toRefs, onMounted, ref, computed } from "vue";
import { Search2 } from "@nutui/icons-vue-taro";
import request from "@/utils/request";
const show = ref(true);
const emit = defineEmits(["close"]);
const data = ref();
const keyword = ref("");
const search = () => {
  getData();
};
const close = (data) => {
  show.value = false;
  emit("close", data);
};
const columns = ref([]);

const confirm = (item) => {
  close({ ...item });
};
const getData = () => {
  request({
    url: "getBaseInfoList",
    data: {
      name: "CompanyName",
      keyword: keyword.value,
    },
  })
    .then((res) => {
      columns.value = res.list || [];
      if (keyword.value && !columns.value.length) {
        columns.value = [{ id: -1, value: "其他" }];
      }
    })
    .catch((err) => console.log("Oh, error", err));
};
getData();
</script>
<style lang="less">
page {
}

.page-container {
  .nut-searchbar {
    background-color: transparent;
    padding: 0;

    .nut-searchbar__search-input {
      background-color: white;
      border-radius: 10px;
    }
  }

  .class-menu {
    margin: 0;

    .nut-menu__bar {
      background-color: transparent;
      box-shadow: none;

      .nut-menu__item {
        margin: 0 5px;
        flex-shrink: 0;
        flex: auto;

        .nut-menu__title-text {
          font-weight: 400;
        }
      }
    }

    .nut-popup {
      border-bottom-left-radius: 12px;
      border-bottom-right-radius: 12px;

      .nut-menu-item__option {
        justify-content: center;

        .nut-menu-item__span {
          position: absolute;
          left: 24px;
        }
      }
    }
  }
}
</style>
