<template>
  <div class="gangwei-page-container px-2.5 py-4">
    <nut-searchbar v-model="query.spuName" placeholder="搜索产品名称" @search="queryList">
      <template #leftin>
        <Search />
      </template>
    </nut-searchbar>
    <div class="list mt-3" v-if="list.length">
      <ListItem v-for="(item, index) in list" :key="item.id" :value="item">
      </ListItem>
      <p v-if="reachBottom" class="w-full text-center text-gray-400 py-2">{{ hasNextPage ? '正在努力加载' : '已经到底了' }}</p>
    </div>
    <nut-empty v-else description="暂无数据"></nut-empty>
  </div>
</template>

<script setup>
import ListItem from './list-item.vue'
import { computed, ref, reactive } from 'vue'
import { Search } from '@nutui/icons-vue-taro'
import request from '@/utils/request'
import { useReachBottom } from '@tarojs/taro'

const reachBottom = ref(false)
useReachBottom(() => {
  reachBottom.value = true
  if (hasNextPage.value) {
    query.pn += 1
    getList()
  }
})
const list = ref([])
const query = reactive({
  pn: 1,
  rn: 10,
  spuName: '',
})
const hasNextPage = ref(true)
const getList = async () => {
  const res = await request({
    url: 'qiugouList',
    data: {
      ...query
    }
  })
  if (query.pn === 1) {
    list.value = res.list || []
  } else {
    list.value = list.value.concat(res.list || [])
  }
  hasNextPage.value = res.total ? query.pn * 10 < res.total : false
}
const queryList = () => {
  query.pn = 1
  getList()
}
getList()
</script>

<style lang="less">
page {
  background-color: white;
}

.gangwei-page-container {
  .isActiveText {
    color: var(--theme-color)
  }

  .nut-searchbar {
    background-color: transparent;
    padding: 0;

    .nut-searchbar__search-input {
      // background-color: #f1f4fa;
      border-radius: 6px;
    }
  }

  .class-menu {
    margin: 0;

    .nut-menu-item__content {
      
      padding: 0;
    }

    &.hangyeActive {
      &>.nut-menu__bar {
        .nut-menu__item {
          &:last-child {
            color: var(--theme-color);
          }
        }
      }
    }

    &.cityActive {
      &>.nut-menu__bar {
        .nut-menu__item {
          &:first-child {
            color: var(--theme-color);
          }
        }
      }
    }

    .nut-menu__bar {
      background-color: transparent;
      box-shadow: none;

      .nut-menu__item {
        margin: 0 5px;
        padding: 0 8px;
        min-width: 64px;
        flex-shrink: 0;
        flex: auto;
        --nut-menu-item-font-size: 14px !important;
        --nut-menu-item-text-color: #333333 !important;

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