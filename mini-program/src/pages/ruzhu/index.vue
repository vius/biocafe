<template>
  <section class="px-2.5 py-1">
    <nut-form ref="formRef" :model-value="formData" :rules="rules">
      <section class="p-3 border-0 border-b border-gray-100 border-solid">
        <p class="text-base font-bold">认证企业入驻</p>
        <p class="tilte-4 mt-1">提交后平台会尽快与您联系，请保持电话畅通</p>
      </section>
      <nut-form-item label="企业名称" prop="companyName">
        <nut-input v-model="formData.companyName" placeholder="请输入企业名称" type="text" />
      </nut-form-item>
      <nut-form-item label="所属行业" prop="hangyeId">
        <nut-input placeholder="请选择所属行业" v-model="selectHangyeName" :readonly="true" @click="show = true"></nut-input>
        <SelectHangye v-if="show" @close="closePopup"></SelectHangye>
      </nut-form-item>
      <nut-form-item label="手机号" prop="phone">
        <nut-input v-model="formData.phone" placeholder="请输入手机号" type="number" />
      </nut-form-item>
      <nut-form-item label="经营范围" prop="jingyingDesc">
        <nut-textarea v-model="formData.jingyingDesc" placeholder="请输入公司经营范围" type="text"
          :autosize="{ maxHeight: 90, minHeight: 24 }" />
      </nut-form-item>
      <nut-form-item label="联系人" prop="applyName">
        <nut-input v-model="formData.applyName" placeholder="请输入联系称呼，如王先生" type="text" />
      </nut-form-item>
      <nut-form-item label="备注" prop="remark">
        <nut-textarea v-model="formData.remark" placeholder="请输入备注信息" type="text"
          :autosize="{ maxHeight: 100, minHeight: 50 }" />
      </nut-form-item>
      <nut-form-item prop="button">
        <nut-button type="primary" @click="submit" :block="true">提交</nut-button>
      </nut-form-item>
    </nut-form>
  </section>
</template>
<script setup>
import { ref, watch } from 'vue'
import UploadImage from '@/components/upload-image/index.vue'
import { gotoRuzhuPage } from '@/hooks/navigate'
import SelectHangye from '@/components/select-hangye-class/index.vue'
import request from '@/utils/request'

const formData = ref({
  companyName: '',
  hangyeId: 0,
  phone: '',
  applyName: '',
  jingyingDesc: '',
})
const formRef = ref(null)
const show = ref(false)
const selectHangyeName = ref('')
const closePopup = (data) => {
  show.value = false
  if (data) {
    formData.value.hangyeId = data.value
    selectHangyeName.value = data.text
  }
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
  companyName: [
    { required: true, message: '请输入公司名称' }
  ],
  hangyeId: [
    { required: true, message: '请选择所属行业' },
  ],
  phone: [
    { required: true, message: '请输入手机号' },
    { validator: phoneValidator, message: '手机号格式不正确' }
  ]
}
const submit = () => {
  formRef.value?.validate().then(({ valid, errors }) => {
    if (valid) {
      request({
        url: 'companyApply',
        data: {
          ...formData.value,
          phone: +formData.value.phone
        },
        method: 'POST'
      })
        .then((res) => {
          const { show } = useToast({
            title: '入驻申请成功',
            icon: 'success'
          });
          show()
          setTimeout(() => {
            navigateBack()
          }, 1000);
        })
        .catch((err) => console.log('Oh, error', err))
    }
  })
}

</script>