<template>
  <section class="px-2.5 py-1">
    <nut-form ref="formRef" :model-value="formData" :rules="rules" :disabled="isView">
      <section class="p-3 border-0 border-b border-gray-100 border-solid" v-if="!isView">
        <p class="text-base font-bold">发送询价单给商家</p>
        <p class="tilte-4 mt-1">提交后商家会尽快与您联系，请保持电话畅通</p>
      </section>
      <nut-form-item label="询价产品" prop="spuId" required>
        <nut-input v-model="formData.spuName" readonly type="text" />
      </nut-form-item>
      <nut-form-item label="需求数量" prop="cnt">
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
      <nut-form-item prop="button" v-if="!isView">
        <nut-button type="primary" @click="submit" :block="true">提交</nut-button>
      </nut-form-item>
    </nut-form>
  </section>
</template>
<script setup>
import { ref, watch } from 'vue'
import UploadImage from '@/components/upload-image/index.vue'
import request from '@/utils/request'
import { showToast, navigateBack, getStorageSync, setNavigationBarTitle } from '@tarojs/taro'
const detail = getStorageSync('xunjia-detail') || {}
const getDetail = async () => {
  const data = await request({
    url: 'getXunjiaDetail',
    data: {
      id: detail.id
    }
  })
  formData.value = data
  console.log('hahahahah', formData.value)
}
const formData = ref({
  spuName: detail.spuName || '',
  spuId: detail.spuId,
  cnt: detail.cnt || '',
  phone: detail.phone || '',
  nickName: detail.nickName || '',
  remark: detail.remark || '',
})
const isView = !!detail.view || !!detail.id
if (isView) {
  setNavigationBarTitle({
    title: '询价详情'
  })
  getDetail()
}
const phoneValidator = (val) => {
  const telReg = /^1[3-9]\d{9}$/
  if (!val) {
    return Promise.reject('请输入手机号')
  } else if (!telReg.test(val)) {
    return Promise.reject('手机号格式不正确')
  } else {
    return Promise.resolve()
  }
}
const rules = {
  cnt: [
    { required: true, message: '请输入求购数量' },
  ],
  phone: [
    { required: true, message: '请输入手机号', validator: phoneValidator },
  ]
}
const formRef = ref(null)
const submit = () => {
  formRef.value?.validate().then(({ valid, errors }) => {
    if (valid) {
      if (valid) {
        request({
          url: 'faXunjia',
          method: 'POST',
          data: formData.value
        })
          .then((res) => {
            showToast({
              title: '询价申请成功',
              icon: 'success'
            })
            navigateBack()
          })
          .catch((err) => console.log('Oh, error', err))
      }
    }
  })
}
</script>