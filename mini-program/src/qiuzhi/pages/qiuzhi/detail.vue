<template>
  <section class="px-2.5 py-1">
    <nut-form ref="formRef" :disabled="true">
      <nut-form-item label="求职岗位" prop="gangweiName">
        <nut-input v-model="formData.gangweiName" placeholder="请输入求职意向岗位，如采购" type="text" />
      </nut-form-item>
      <nut-form-item label="意向行业" prop="companyCates">
        <nut-textarea v-model="formData.companyCateNames" placeholder="请选择意向行业" type="text" readonly
          @click="show = true" :autosize="{ maxHeight: 80 }" />
      </nut-form-item>
      <nut-form-item label="工作城市" prop="cityIds">
        <nut-textarea v-model="formData.cityNames" placeholder="请选择工作城市" type="text" readonly
          @click="showSelectCity = true" :autosize="{ maxHeight: 80 }" />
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
    </nut-form>
  </section>
</template>
<script setup>
import request from '@/utils/request'
import { useRouter, setNavigationBarTitle } from '@tarojs/taro'
import { getNamesFromHangList, getNamesFromWorkAddrList } from '@/utils'

import { computed } from 'vue';
setNavigationBarTitle({
  title: '求职详情'
})
const { params = {} } = useRouter()
const formData = ref({
  gangweiName: '',
  companyCateNames: '',
  cityNames: '',
  phone: '',
  lianxiren: '',
  gerenDesc: '',
})
const getDetail = async () => {
  const data = await request({
    url: 'qiuzhiDetail',
    data: {
      qiuzhiId: +params.id
    }
  })
  formData.value = Object.assign(formData.value, {
    companyCateNames: getNamesFromHangList(data.hangyeList),
    cityNames: getNamesFromWorkAddrList(data.workAddrList)
  }, data)
}
getDetail()
</script>