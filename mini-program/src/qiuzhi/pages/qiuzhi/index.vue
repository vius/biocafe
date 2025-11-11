<template>
  <section class="px-2.5 py-1">
    <nut-form ref="formRef" :model-value="formData" :rules="rules">
      <section class="p-3 border-0 border-b border-gray-100 border-solid">
        <p class="text-base font-bold">发布求职意向给企业</p>
        <p class="tilte-4 mt-1">提交后企业会尽快与您联系，请保持电话畅通</p>
      </section>
      <nut-form-item label="求职岗位" prop="gangweiName">
        <nut-input v-model="formData.gangweiName" placeholder="请输入求职意向岗位，如采购" type="text" />
      </nut-form-item>
      <nut-form-item label="意向行业" prop="companyCates">
        <nut-textarea v-model="companyCateNames" placeholder="请选择意向行业" type="text" readonly @click="show = true"
          :autosize="{ maxHeight: 80, minHeight: 30 }" />
        <SelectMultipleHangye v-if="show" :value="companyCates" @close="closePopup"></SelectMultipleHangye>
      </nut-form-item>
      <nut-form-item label="工作城市" prop="cityIds">
        <nut-textarea v-model="cityNames" placeholder="请选择工作城市" type="text" readonly @click="showSelectCity = true"
          :autosize="{ maxHeight: 80, minHeight: 30 }" />
        <SelectMultipleCity v-if="showSelectCity" :value="cityIds" @close="closeSelectCityPopup">
        </SelectMultipleCity>
      </nut-form-item>
      <nut-form-item label="手机号" prop="phone">
        <nut-input v-model="formData.phone" placeholder="请输入手机号" type="number" />
      </nut-form-item>
      <nut-form-item label="联系人" prop="lianxiren">
        <nut-input v-model="formData.lianxiren" placeholder="请输入联系称呼，如王先生" type="text" />
      </nut-form-item>
      <nut-form-item label="个人介绍" prop="gerenDesc">
        <nut-textarea v-model="formData.gerenDesc" placeholder="请输入个人介绍" type="text"
          :autosize="{ maxHeight: 80, minHeight: 30 }" />
      </nut-form-item>
      <nut-form-item prop="button">
        <nut-button type="primary" @click="submit" :block="true">提交</nut-button>
      </nut-form-item>
    </nut-form>
  </section>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import request from '@/utils/request'
import { useRouter } from '@tarojs/taro'
import SelectMultipleHangye from '@/components/select-multiple-hangye-popup/index.vue'
import SelectMultipleCity from '@/components/select-multiple-city/index.vue'
const formData = ref({
  gangweiName: '',
  companyCates: [],
  cityIds: [],
  phone: '',
  lianxiren: '',
  gerenDesc: '',
})
const companyCates = ref([])
const companyCateNames = computed(() => {
  const names = companyCates.value.map(item => item.value)
  return names.join('、')
})
const show = ref(false)
const closePopup = (data) => {
  show.value = false
  if (data) {
    companyCates.value = data
    formData.value.companyCates = data.map(item => item.id)
  }
}
const cityIds = ref([])
const cityNames = computed(() => {
  const names = cityIds.value.map(item => item.value)
  return names.join('、')
})
const showSelectCity = ref(false)
const closeSelectCityPopup = (data) => {
  showSelectCity.value = false
  if (data) {
    cityIds.value = data
    formData.value.cityIds = data.map(item => item.id)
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
const notEmptyValidator = (val, item) => {
  if (Array.isArray(val)) {
    if (val.length) {
      return Promise.resolve()
    } else {
      return Promise.reject(item.message)
    }
  }
}
const rules = {
  gangweiName: [
    { required: true, message: '请输入求职意向岗位' }
  ],
  companyCates: [
    { required: true, message: '请选择意向行业', validator: notEmptyValidator },
  ],
  phone: [
    { required: true, message: '请输入手机号', validator: phoneValidator },
  ],
  cityIds: [
    { required: true, message: '请选择工作城市', validator: notEmptyValidator },
  ]
}
const formRef = ref(null)

const { params = {} } = useRouter()
const id = params.id
const getDetail = async () => {
  const data = await request({
    url: 'qiuzhiDetail',
    data: {
      qiuzhiId: +id
    }
  })
  const hangyeList = (data.hangyeList || []).map(item => {
    return {
      id: item.companyCate,
      value: item.companyCateName
    }
  })
  const workAddrList = (data.workAddrList || []).map(item => {
    return {
      id: item.cityId,
      value: item.cityName
    }
  })
  formData.value = Object.assign(formData.value, {
    cityIds: workAddrList.map(item => item.id),
    companyCates: hangyeList.map(item => item.id)
  }, data)
  companyCates.value = hangyeList
  cityIds.value = workAddrList
}
console.log('求职id', id)
if (id) {
  getDetail()
}
const submit = () => {
  formRef.value?.validate().then(({ valid, errors }) => {
    if (valid) {
      let url = id ? 'updateQiuzhi' : 'faQiuZhi'
      request({
        url,
        data: {
          ...formData.value,
          phone: +formData.value.phone,
          status: undefined
        },
        method: 'POST'
      })
        .then((res) => {
          const { show } = useToast({
            title: '求职申请成功',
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