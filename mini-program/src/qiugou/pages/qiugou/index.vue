<template>
  <section class="px-2.5 py-1">
    <nut-form ref="formRef" :model-value="formData" :rules="rules">
      <section class="p-3 border-0 border-b border-gray-100 border-solid">
        <p class="text-base font-bold">发送求购单给商家</p>
        <p class="tilte-4 mt-1">提交后商家会尽快与您联系，请保持电话畅通</p>
      </section>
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
        <UploadImage :limit="5" @update:urls="updateUrls"></UploadImage>
      </nut-form-item>
      <nut-form-item prop="button">
        <nut-button type="primary" @click="submit" :block="true">提交</nut-button>
        <nut-button @click="gotoRuzhuPage" :block="true" plain type="danger" class="!mt-3">我是厂家，立刻入驻</nut-button>
      </nut-form-item>
    </nut-form>
  </section>
</template>
<script setup>
import { ref, watch } from 'vue'
import UploadImage from '@/components/upload-image/index.vue'
import { gotoRuzhuPage } from '@/hooks/navigate'
import request from '@/utils/request'

const formData = ref({
  spuName: '',
  cnt: '',
  phone: '',
  nickName: '',
  remark: '',
  pics: []
})
const updateUrls = (val) => {
  formData.value.pics = val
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
  spuName: [
    { required: true, message: '请输入产品名称' }
  ],
  cnt: [
    { required: true, message: '请输入求购数量' },
  ],
  phone: [
    { required: true, message: '请输入手机号', validator: phoneValidator },
  ]
}
const formRef = ref(null)

const reset = () => {
  formRef.value?.reset()
}

const submit = () => {
  formRef.value?.validate().then(({ valid, errors }) => {
    if (valid) {
      if (valid) {
        request({
          url: 'faQiuGou',
          data: formData.value,
          method: 'POST'
        })
          .then((res) => {
            const { show } = useToast({
              title: '求购申请成功',
              icon: 'success',
            });
            show()
            setTimeout(() => {
              navigateBack()
            }, 1000);
          })
          .catch((err) => console.log('Oh, error', err))
      }
    }
  })
}
</script>