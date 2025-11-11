# Confirmation Dialog Component

A reusable confirmation dialog component for the mini-program.

## Features

- Simple API with v-model support
- Customizable title and content
- Confirm and cancel events
- Styled to match the application design

## Usage

```vue
<template>
  <div>
    <nut-button type="primary" @click="showConfirmDialog">显示确认对话框</nut-button>
    
    <!-- 使用确认对话框组件 -->
    <ConfirmDialog
      v-model:visible="dialogVisible"
      title="确定要下架吗?"
      content="商品下架后可以重新上架"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ConfirmDialog from '@/components/confirm-dialog/index.vue'

// 控制对话框显示
const dialogVisible = ref(false)

// 显示确认对话框
const showConfirmDialog = () => {
  dialogVisible.value = true
}

// 处理确认按钮点击
const handleConfirm = () => {
  console.log('用户点击了确认')
  // 在这里执行确认后的操作，例如调用API下架商品
  dialogVisible.value = false
}

// 处理取消按钮点击
const handleCancel = () => {
  console.log('用户点击了取消')
}
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | String | '确认' | Dialog title |
| content | String | '' | Dialog content |
| visible | Boolean | false | Controls dialog visibility |

## Events

| Event | Description |
|-------|-------------|
| update:visible | Emitted when dialog visibility changes |
| confirm | Emitted when confirm button is clicked |
| cancel | Emitted when cancel button is clicked |
