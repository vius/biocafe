<template>
  <el-cascader class="w-full" v-model="classId" :options="options" :props="{ checkStrictly: false, label: 'value', value: 'id', multiple: true, emitPath: false }" :placeholder="placeholder" clearable />
</template>
<script setup>
import { useVModel } from '@vueuse/core'
import { getOptions, options } from './useData'
const props = defineProps(['modelValue', 'needAll', 'placeholder'])
const placeholder = props.placeholder || '请选择地址'
const emit = defineEmits(['update:modelValue'])
const classId = useVModel(props, 'modelValue', emit)
getOptions()
</script>