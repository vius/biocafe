<template>
  <div class="page-container px-2.5 py-4">
    <nut-searchbar v-model="query.name" placeholder="搜索产品名称" @search="queryList()" clearable @clear="queryList()">
      <template #leftin>
        <Search />
      </template>
    </nut-searchbar>
    <nut-cell :title="'已选分类：' + selectName" @click="show = true"></nut-cell>
    <div class="list flex flex-wrap justify-between">
      <ListItem v-for="(item, index) in list" :key="item.spuId" :value="item"></ListItem>
      <p v-if="hasNextPage.value" class="w-full text-center text-gray-400 py-2">{{ hasNextPage ? '正在努力加载' : '已经到底了' }}
      </p>
      <p v-if="!list.length" class="mt-24 text-base font-normal text-gray-500 text-center w-full h-[250px]">暂无数据</p>
    </div>
    <SelectProductClass v-if="show" @close="closePopup" :value="selectedValue" />
  </div>
</template>

<script setup>
import ListItem from './list-item.vue'
import { reactive, toRefs, onMounted, ref, computed } from 'vue'
import { Search } from '@nutui/icons-vue-taro'
import SelectProductClass from '@/components/select-product-class/index.vue'
import request from '@/utils/request'
const list = ref([])
const query = reactive({
  name: '',
  classId: -1,
  pn: 1,
  rn: 10
})
const selectName = ref('全部')
const hasNextPage = ref(true)
const getList = async () => {
  const res = await request({
    url: 'searchgoods',
    data: {
      ...query
    }
  })
  list.value = list.value.concat(res.list || [])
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

queryList()
useReachBottom(() => {
  if (hasNextPage.value) {
    console.log('reach bottom')
    query.pn += 1
    getList()
  }
})

const show = ref(false)
const selectedValue = ref()
const closePopup = (data) => {
  show.value = false
  selectedValue.value = data
  if (!data) {
    return
  }
  const info = data[0]
  if (info) {
    query.classId = info.id
    selectName.value = info.value
  } else {
    query.classId = -1
    selectName.value = '全部'
  }
  queryList()
}
</script>
<style lang="less">
page {}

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