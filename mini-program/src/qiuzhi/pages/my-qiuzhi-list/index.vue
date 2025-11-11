<template>
  <div class="gangwei-page-container px-2.5 py-4">
    <nut-searchbar v-model="query.gangweiName" placeholder="搜索岗位名称" @search="queryList">
      <template #leftin>
        <Search />
      </template>
    </nut-searchbar>
    <section class="flex flex-nowrap overflow-auto items-center bg-white flex rounded mt-1">
      <span class="flex-shrink-0 text-center text-xs px-2" :class="{ isActiveText: isAll }" @click="clickAll">重置</span>
      <nut-menu class="bg-transparent class-menu !relative !w-auto"
        :class="{ cityActive: cityIds.length, hangyeActive: companyCates.length }" active-color="#4AC4D0">
        <nut-menu-item ref="cityIdsRef" :title="cityNames" @open="show = true" @close="show = false">
        </nut-menu-item>
        <nut-menu-item ref="companyCatesRef" :title="companyCateNames">
          <SelectMultipleHangye :value="companyCates" @close="closePopup"></SelectMultipleHangye>
        </nut-menu-item>
      </nut-menu>
    </section>
    <div class="list" v-if="list.length">
      <ListItem v-for="(item, index) in list" :key="item.id" :value="item" @refreshlist="queryList">
      </ListItem>
      <p v-if="reachBottom" class="w-full text-center text-gray-400 py-2">{{ hasNextPage ? '正在努力加载' : '已经到底了' }}</p>
    </div>
    <nut-empty v-else description="暂无数据"></nut-empty>
    <SelectMultipleCity v-if="show" :value="cityIds" @close="closeSelectCityPopup" :overlay="false" :zIndex="50000">
    </SelectMultipleCity>
  </div>
</template>

<script setup>
import ListItem from './list-item.vue'
import { computed, ref, reactive } from 'vue'
import { Search } from '@nutui/icons-vue-taro'
import request from '@/utils/request'
import { useReachBottom } from '@tarojs/taro'
import SelectMultipleHangye from '@/components/select-multiple-hangye/index.vue'
import SelectMultipleCity from '@/components/select-multiple-city/index.vue'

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
  gangweiName: '',
  arrHangye: [],
  arrCity: []
})
const isAll = computed(() => {
  return !companyCates.value.length && !cityIds.value.length
})
const hasNextPage = ref(true)
const companyCates = ref([])
const companyCatesRef = ref()
const companyCateNames = computed(() => {
  const length = companyCates.value.length
  if (length === 0) {
    return '所属行业'
  }
  if (length > 1) {
    return '选择多个'
  }
  return companyCates.value[0].value
})
const closePopup = (data) => {
  companyCatesRef.value.toggle()
  if (data) {
    companyCates.value = data
    query.arrHangye = data.map(item => item.id)
    queryList()
  }
}
const show = ref(false)
const cityIds = ref([])
const cityIdsRef = ref()
const cityNames = computed(() => {
  const length = cityIds.value.length
  if (length === 0) {
    return '工作城市'
  }
  if (length > 1) {
    return '选择多个'
  }
  return cityIds.value[0].value
})
const closeSelectCityPopup = (data) => {
  show.value = false
  cityIdsRef.value && cityIdsRef.value.toggle()
  if (data) {
    cityIds.value = data
    query.arrCity = data.map(item => item.id)
    queryList()
  }
}
const clickAll = () => {
  query.arrCity = []
  query.arrHangye = []
  cityIds.value = []
  companyCates.value = []
  queryList()
}
const getList = async () => {
  console.log('qury', query)
  const res = await request({
    url: 'myQiuzhiList',
    data: {
      ...query,
      status: -1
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