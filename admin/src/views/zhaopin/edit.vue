<template>
  <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" class="job-form" :disabled="isView">
    <el-form-item label="招聘公司" prop="companyId">
      <SelectShop v-model="form.companyId" :disabled="!isSuperAdmin"></SelectShop>
    </el-form-item>
    <el-form-item label="行业" prop="companyCates">
      <SelectIndustry v-model="form.companyCates" :multiple="true"></SelectIndustry>
    </el-form-item>
    <el-form-item label="岗位名称" prop="gangweiName">
      <el-input v-model="form.gangweiName" placeholder="请输入岗位名称" />
    </el-form-item>
    <el-form-item label="岗位类型" prop="gangweiType">
      <el-input v-model="form.gangweiType" placeholder="请输入岗位类型" />
    </el-form-item>
    <el-form-item label="职位描述" prop="zhiweiDesc">
      <el-input v-model="form.zhiweiDesc" type="textarea" :rows="4" placeholder="请输入职位描述" />
    </el-form-item>
    <el-form-item label="任职要求" prop="renzhiDesc">
      <el-input v-model="form.renzhiDesc" type="textarea" :rows="4" placeholder="请输入任职要求" />
    </el-form-item>
    <el-form-item label="工作地点" prop="cityIds">
      <SelectAddress v-model="form.cityIds" placeholder="请输入工作地点"></SelectAddress>
    </el-form-item>
    <el-form-item label="联系人" prop="lianxiren">
      <el-input v-model="form.lianxiren" placeholder="请输入联系人" />
    </el-form-item>
    <el-form-item label="联系方式" prop="contackNumber">
      <el-input v-model="form.contackNumber" placeholder="请输入联系方式" />
    </el-form-item>
  </el-form>
  <span class="dialog-footer" v-if="!isView">
    <el-button @click="close()">取消</el-button>
    <el-button type="primary" @click="handleSubmit">保存</el-button>
  </span>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import SelectShop from '@/components/search-shop/index.vue'
import SelectIndustry from '@/components/search-industry/index.vue'
import SelectAddress from '@/components/select-address/index.vue'
import Api from '@/api/company/zhaopin'
import axios from '@/utils/axios'
import { useUser } from '@/hooks/useUser'
const emits = defineEmits(['close'])
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  },
  type: {
    type: Number,
    default: 1
  },
})
const formRef = ref()
const { value } = props
const { hangyeList = [], workAddrList = [], status, ...rest } = value
const form = reactive({
  ...rest,
  companyCates: hangyeList.map(item => item.companyCate),
  cityIds: workAddrList.map(item => item.cityId),
})
const isView = props.type === 1
const isAdd = props.type === 2
const isEdit = props.type === 3
const { isSuperAdmin, info } = useUser()
if (!isSuperAdmin.value && isAdd) {
  const data = info.value
  form.companyId = data.shopId
  form.lianxiren = data.nickName
  form.contackNumber = data.phone
}

const rules = {
  companyId: [{ required: true, message: '请选择公司', trigger: 'change' }],
  companyCates: [{ required: true, message: '请输入行业', trigger: 'blur' }],
  gangweiName: [{ required: true, message: '请输入岗位名称', trigger: 'blur' }],
  gangweiType: [{ required: true, message: '请输入岗位类型', trigger: 'blur' }],
  zhiweiDesc: [{ required: true, message: '请输入职位描述', trigger: 'blur' }],
  renzhiDesc: [{ required: true, message: '请输入任职要求', trigger: 'blur' }],
  cityIds: [{ required: true, message: '请输入工作地点', trigger: 'blur' }],
  lianxiren: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
  contackNumber: [{ required: true, message: '请输入联系方式', trigger: 'blur' }]
}

const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    const url = isEdit ? Api.update : Api.add
    await axios.post(url, { ...form, id: props.value.id })
    ElMessage.success('保存成功')
    close(true)
  } catch (error) {
    ElMessage.error('请填写完整所有必填项')
  }
}
const close = (refresh = false) => {
  emits('close', refresh)
}
</script>

<style scoped>
.job-form {
  overflow-y: auto;
  padding-right: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

:deep(.el-form-item__label) {
  font-weight: 500;
}

:deep(.el-textarea__inner) {
  font-family: inherit;
}
</style>