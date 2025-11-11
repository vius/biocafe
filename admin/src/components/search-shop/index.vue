<template>
  <section class="w-full">
    <el-select v-model="shopId" filterable placeholder="请选择公司" clearable @change="handleChange">
      <el-option v-for="item in options" :key="item.id" :label="item.name" :value="item.id">
      </el-option>
    </el-select>
  </section>
</template>
<script setup>
import { useVModel } from '@vueuse/core'
import { getOptions, options } from './useData'
const props = defineProps(['modelValue', 'needAll'])
const emit = defineEmits(['update:modelValue', 'change'])
const shopId = useVModel(props, 'modelValue', emit)
getOptions()
const handleChange = () => {
  emit('change', shopId.value)
}
</script>