<template>
  <el-pagination :small="small" v-model:page-size="pageSize" v-model:currentPage="pageNum" :pageSizes="pageSizes" :background="background" :layout="layout" :total="total" @size-change="handleSizeChange" @current-change="handleCurrentChange"
    :page-count="pageCount" />
</template>

<script lang="ts" setup>
defineProps({
  small: {
    type: Boolean,
    default: false
  },
  layout: {
    type: String,
    default: 'total, sizes, prev, pager, next, jumper'
  },
  background: {
    type: Boolean,
    default: true
  },
  total: {
    type: Number,
    default: 0
  },
  pageSizes: {
    type: Array,
    default: () => [10, 20, 30, 50, 100]
  },
  pageCount: {
    type: Number,
    default: null
  },
  onRefresh: {
    type: Function
  }
})
const pageNum = defineModel('pageNum', { default: 1 })
const pageSize = defineModel('pageSize', { default: 10 })

const emit = defineEmits(['refresh'])
const handleSizeChange = () => {
  pageNum.value = 1
  emit('refresh')
}
const handleCurrentChange = () => {
  emit('refresh')
}
</script>
