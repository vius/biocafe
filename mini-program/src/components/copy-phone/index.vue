<template>
  <nut-dialog teleport="#app" title="联系信息" v-model:visible="show" ok-text="复制" @ok="copy" @closed="close">
    <p class="flex gap-2 leading-4 mb-2 text-sm">
      <span>联系人:</span>
      <span>{{ props.value.name }}</span>
    </p>
    <p class="flex gap-2 leading-4 text-sm">
      <span>联系方式:</span>
      <span>{{ props.value.phone }}</span>
    </p>
  </nut-dialog>
</template>

<script setup>
import { ref } from 'vue'
const emits = defineEmits(['close'])
const props = defineProps(['value'])
const show = ref(true)
const copy = () => {
  setClipboardData({
    data: props.value.phone,
    success: function (res) {
    }
  })
}
const close = () => {
  show.value = false
  emits('close')
}

</script>
<style>
.view-btn {
  font-weight: 500;
  font-size: 14px;
  color: #4AC4D0;
}

.lianxi-btn {
  background: linear-gradient(90deg, #57D3DF 0%, #31A8B5 100%);
  border-radius: 4px 4px 4px 4px;
  color: white;
  padding: 5px;
  text-align: center;
  font-size: 12px;
}
</style>