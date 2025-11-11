<template>
  <div class="bg-[#EEF6F7] mt-2.5 rounded-xl p-3 message-item" @click="itemClick()">
    <div class="avatar-container mr-3">
      <img :src="message.avatar" class="avatar" />
      <span v-if="message.readTime === 0" class="badge"></span>
    </div>
    <div class="message-content">
      <div class="flex mb-1.5 flex items-center">
        <TextEllipsis class="title-2 max-w-12">{{ message.nickName }}</TextEllipsis>
      </div>
      <section class="flex justify-between items-center">
        <div class="message-type">{{ message.typeText }}</div>
        <TextEllipsis class="time">{{ timeFormat(message.createTime) }}</TextEllipsis>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { timeFormat } from '@/utils'
import { gotoMessageDetailPage } from '@/hooks/navigate'
import ListItem from './list-item.vue'
import TextEllipsis from '@/components/text-ellipsis/index.vue'

const props = defineProps(['value'])
const message = props.value
const itemClick = () => {
  message.readTime = new Date().getTime()
  gotoMessageDetailPage(props.value.id)
}
</script>
<style lang="less">
.message-item {
  display: flex;
  padding: 16px;
  margin-top: 10px;

  &:nth-child(3n+1) {
    background-color: #EEF6F7;
  }

  &:nth-child(3n+2) {
    background-color: #F7F3F8;
  }

  &:nth-child(3n) {
    background-color: #EEF7EF;
  }

  .avatar-container {
    position: relative;
    flex-shrink: 0;
  }

  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
  }

  .badge {
    position: absolute;
    top: 0px;
    right: 0px;
    background-color: #ff4d4f;
    color: white;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .message-content {
    flex: 1;
    min-width: 0;
  }

  .title {
    display: flex;
    gap: 8px;
    font-size: 14px;
  }

  .name {
    font-weight: 500;
    color: #333;
  }

  .company {
    color: #666;
  }

  .time {
    color: #999;
    font-size: 12px;
    flex-shrink: 0;
  }

  .message-type {
    font-size: 14px;
    color: #666;
  }
}
</style>