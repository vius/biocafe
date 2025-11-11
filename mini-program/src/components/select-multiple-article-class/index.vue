<template>
  <nut-popup :catch-move="true" v-model:visible="show" :position="props.position" :overlay="props.overlay"
    :z-index="props.zIndex" :lock-scroll="true" :safe-area-inset-bottom="true">
    <section class="flex flex-col overflow-hidden bg-white w-[100vw]" :class="props.class">
      <scroll-view :scroll-y="true" class="max-h-[48px] overflow-auto flex flex-wrap gap-1 p-2" v-if="selected.length">
        <nut-tag v-for="item in selected" :key="item.id" closeable type="success" class="mr-1 mb-1"
          @close="removeItem(item.id)"> {{
            item.value }}
        </nut-tag>
      </scroll-view>
      <section class="flex flex-1 overflow-hidden">
        <scroll-view :scroll-y="true" class="h-[50vh] w-1/3  border-r border-gray-200 overflow-y-auto">
          <li v-for="category in subList" :key="category.id" @click="selectCategory(category)" :class="[
            'text-center px-1 py-2 text-base break-all',
            selectedCategory.id === category.id
              ? 'bg-cyan-50 text-cyan-400'
              : 'text-gray-600'
          ]">
            {{ category.value }}
          </li>
        </scroll-view>
        <section class="font-sans py-2 flex flex-col overflow-hidden flex-1 bg-gray-100">
          <section class="flex-1 overflow-auto px-2 pb-2">
            <div class="grid grid-cols-2 gap-3">
              <span v-for="item in thirdSubList" :key="item.id" @click="toggleSelection(item)" :class="[
                'p-2 rounded text-xs flex items-center justify-center',
                selectedIds.includes(item.id)
                  ? 'bg-cyan-50 text-cyan-400'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              ]">
                {{ item.value }}
              </span>
            </div>
          </section>
        </section>
      </section>
      <section class="bg-white flex pt-2 px-6">
        <nut-button @click="clearAll" type="warning" class="px-6">
          清空
        </nut-button>
        <section class="flex-1 justify-end flex gap-2">
          <nut-button @click="close()" type="default" class="mr-2 px-6">
            取消
          </nut-button>
          <nut-button @click="complete" type="primary" class="px-6">
            完成
          </nut-button>
        </section>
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
  },
  id: {
    type: Number,
    default: 0
  },
  position: {
    type: String,
    default: 'bottom'
  },
  class: {
    type: String,
    default: ''
  },
  overlay: {
    type: Boolean,
    default: true
  },
  zIndex: {
    type: Number,
    default: 2000
  }
})
const list = ref([])
const selected = ref([...props.value])
const selectedCategory = ref(null)
const getData = () => {
  request({
    url: 'getBaseInfoList',
    data: {
      name: 'ArticleCate'
    }
  })
    .then((res) => {
      list.value = res.list || []
      if (!selectCategory.value) {
        selectedCategory.value = list.value[0]
      }
    })
    .catch((err) => console.log('Oh, error', err))
}
getData()
const subList = computed(() => {
  const id = props.id
  if (!id) {
    return []
  }
  const target = list.value.find(item => item.id === id)
  return target ? target.children : []
})
const thirdSubList = computed(() => {
  const id = selectedCategory.value ? selectedCategory.value.id : ''
  if (!id) {
    return []
  }
  const target = subList.value.find(item => item.id === id)
  return target ? target.children : []
})
const toggleSelection = (item) => {
  const { id } = item
  let index = -1
  selected.value.forEach((option, i) => {
    if (option.id === id) {
      index = i
    }
  })

  if (index === -1) {
    selected.value.push(item)
  } else {
    selected.value.splice(index, 1)
  }
}
const selectCategory = (category) => {
  selectedCategory.value = category
}
const selectedIds = computed(() => {
  return selected.value.map(item => item.id)
})


const close = (data) => {
  show.value = false
  emit('close', data)
}
const clearAll = () => {
  selected.value = []
}
const complete = ({ selectedValue, selectedOptions }) => {
  close(selected.value)
}
const removeItem = (id) => {
  selected.value = selected.value.filter(item => item.id !== id)
}
</script>
<style lang="less"></style>