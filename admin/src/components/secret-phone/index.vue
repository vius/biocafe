<template>
  <div>
    <!-- 显示手机号码，根据 isMasked 状态来控制 -->
    <span class="w-24 inline-block" :class="{'w-36': props.type === 2}">{{ displayedPhoneNumber }}</span>
    <!-- 切换按钮 -->
    <el-button @click="toggleMask" link type="primary">
      <el-icon>
        <View v-if="isMasked"></View>
        <Hide v-else></Hide>
      </el-icon>
    </el-button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { defineProps } from 'vue';
import { View, Hide } from '@element-plus/icons-vue'
// 定义 props，接收完整的手机号
const props = defineProps({
  phoneNumber: {
    type: String,
    required: true,
    validator: value => value.length === 11 // 确保手机号长度为11位
  },
  type:  {
    type: Number,
    default: 1
  },
});

// 是否以掩码显示的状态
const isMasked = ref(true);

// 计算属性，根据 isMasked 控制展示的手机号格式
const displayedPhoneNumber = computed(() => {
  if (!props.phoneNumber) {
    return '-'
  }
  const phone = props.phoneNumber + ''
  return isMasked.value
    ? phone.slice(0, 3) + '****' + phone.slice(phone.length - 4)
    : phone;
});

// 切换掩码状态
const toggleMask = () => {
  isMasked.value = !isMasked.value;
};
</script>

<style scoped>
button {
  margin-left: 10px;
  padding: 5px 10px;
  cursor: pointer;
}
</style>
