<template>
  <nut-popup v-model:visible="show" position="bottom" @clickCloseIcon="close()">
    <nut-picker v-model="data" :columns="columns" title="行业分类" @confirm="confirm" @cancel="close()" />
  </nut-popup>
</template>

<script setup>
import { reactive, toRefs, onMounted, ref, computed } from 'vue'
import request from '@/utils/request'
const show = ref(true)
const emit = defineEmits(['close'])
const data = ref()
const close = (data) => {
  show.value = false
  emit('close', data)
}
const columns = ref([])

const confirm = ({ selectedValue, selectedOptions }) => {
  close(selectedOptions[0])
}
const getData = () => {
  request({
    url: 'getBaseInfoList',
    data: {
      name: 'CompanyCate'
    }
  })
    .then((res) => {
      columns.value = res.list.map(item => {
        return {
          value: item.id,
          text: item.value,
        }
      })
    })
    .catch((err) => console.log('Oh, error', err))
}
getData()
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