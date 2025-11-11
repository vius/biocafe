<template>
  <section class="px-2.5 py-1">
    <nut-form ref="formRef" :disabled="true">
      <nut-form-item label="求购产品" prop="spuName">
        <nut-input v-model="formData.spuName" placeholder="请输入产品名称" type="text" />
      </nut-form-item>
      <nut-form-item label="数量" prop="cnt">
        <nut-input v-model="formData.cnt" placeholder="请输入数量及单位，如100包" type="text" />
      </nut-form-item>
      <nut-form-item label="手机号" prop="phone">
        <nut-input v-model="formData.phone" placeholder="请输入手机号" type="number" />
      </nut-form-item>
      <nut-form-item label="联系人" prop="nickName">
        <nut-input v-model="formData.nickName" placeholder="请输入联系称呼，如王先生" type="text" />
      </nut-form-item>
      <nut-form-item label="备注" prop="remark">
        <nut-textarea v-model="formData.remark" placeholder="如有其他说明如型号、品牌等要求，请输入" type="text"
          :autosize="{ maxHeight: 100, minHeight: 50 }" />
      </nut-form-item>
      <nut-form-item label="上传图片" prop="pics" label-position="top">
        <nut-space wrap :gutter="12">
          <img v-for="url in formData.pics" :key="url" :src="url" alt="" class="w-16 h-16 rounded">
        </nut-space>
      </nut-form-item>
    </nut-form>
  </section>
</template>
<script setup>
import request from '@/utils/request'
import { useRouter, setNavigationBarTitle, getStorageSync } from '@tarojs/taro'
import { computed } from 'vue';

setNavigationBarTitle({
  title: '求购详情'
})
const data = getStorageSync('qiugou-detail')
const formData = ref({
  ...data
})
const gotoDetail = async () => {
  const id = data.id
  if (id) {
    const data = await request({
      url: 'getQiuGouDetail',
      data: {
        id
      }
    })
    formData.value = data
  }
}
gotoDetail()
</script>