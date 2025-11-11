<template>
  <el-cascader class="w-full" v-model="classId" :options="options" :props="{ checkStrictly: false, label: 'value', value: 'id', multiple: false, emitPath: false }" placeholder="请选择商品分类" clearable />
</template>
<script setup>
import { useVModel } from '@vueuse/core'
import { getOptions, options } from './useData'
const props = defineProps(['modelValue', 'needAll'])
const emit = defineEmits(['update:modelValue'])
const classId = useVModel(props, 'modelValue', emit)
getOptions()
</script>