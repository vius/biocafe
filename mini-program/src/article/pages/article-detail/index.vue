<template>
  <web-view :src="url"></web-view>
</template>
<script setup>
import { useRouter } from '@tarojs/taro'
const { params = {} } = useRouter()
const url = params.url
</script>