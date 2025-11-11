<template>
  <nut-popup v-model:visible="show" position="bottom" @clickCloseIcon="close()">
    <section class="mx-auto font-sans py-2 flex flex-col max-h-[60vh] overflow-hidden">
      <section class="flex-1 overflow-auto px-2 pb-2">
        <div class="grid grid-cols-2 gap-3">
          <button v-for="item in list" :key="item.id" @click="toggleSelection(item)" :class="[
            'p-2 rounded text-xs flex items-center justify-center w-full',
            selectedIds.includes(item.id)
              ? 'bg-cyan-50 text-cyan-400'
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
          ]">
            {{ item.value }}
          </button>
        </div>
      </section>
      <section class="bg-white border-t grid grid-cols-2">
        <nut-button shape="square" @click="clearAll" type="default" :block="true">
          清空
        </nut-button>
        <nut-button shape="square" @click="complete" type="primary" :block="true">
          完成
        </nut-button>
      </section>
    </section>
  </nut-popup>
</template>

<script setup>
import { reactive, toRefs, onMounted, ref, computed } from 'vue'
import request from '@/utils/request'
const show = ref(true)
const emit = defineEmits(['close'])
const props = defineProps({
  value: {
    type: Array,
    default: () => []
  }
})
const selected = ref([...props.value])
const selectedIds = computed(() => {
  return selected.value.map(item => item.id)
})

const close = (data) => {
  show.value = false
  emit('close', data)
}

const toggleSelection = (item) => {
  const { id } = item
  let index = -1
  selected.value.forEach((option, i) => {
    if (option.id === id) {
      index = i
    }
  })

  console.log('index', index, item.id, selected.value)

  if (index === -1) {
    selected.value.push(item)
  } else {
    selected.value.splice(index, 1)
  }
}

const clearAll = () => {
  selected.value = []
}
const list = ref([])

const complete = ({ selectedValue, selectedOptions }) => {
  close(selected.value)
}
const getData = () => {
  request({
    url: 'getBaseInfoList',
    data: {
      name: 'CompanyCate'
    }
  })
    .then((res) => {
      list.value = res.list || []
    })
    .catch((err) => console.log('Oh, error', err))
}
getData()
</script>
<style lang="less"></style>