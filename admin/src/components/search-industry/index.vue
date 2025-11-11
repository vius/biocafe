<template>
  <section class="w-full">
    <el-select v-model="type" placeholder="请选择行业" :multiple="multiple">
      <el-option v-if="props.needAll" label="全部" :value="-1"></el-option>
      <el-option v-for="item in options" :key="item.id" :label="item.value" :value="item.id">
      </el-option>
    </el-select>
  </section>
</template>
<script setup>
import { useVModel } from '@vueuse/core'
import { getOptions, options } from './useData'
const props = defineProps(['modelValue', 'needAll', 'multiple'])
const multiple = props.multiple || false
const emit = defineEmits(['update:modelValue'])
const type = useVModel(props, 'modelValue', emit)
getOptions()
</script>