<template>
  <div class="new-account-form">
    <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="onSubmit" label-width="80px">
      <el-form-item label="行业名称" prop="value">
        <el-input v-model="form.value" placeholder="请输入行业名称"></el-input>
      </el-form-item>
      <el-form-item label="行业编码" prop="id" v-if="isEdit">
        <el-input v-model="form.id" :disabled="true"></el-input>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" :autosize="{ minRows: 3, maxRows: 5 }" placeholder="请输入备注信息"></el-input>
      </el-form-item>
      <el-form-item class="mt-8">
        <el-button type="primary" native-type="submit" class="submit-button">确认提交</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import ConfigApi from '@/api/admin/config'
import axios from '@/utils/axios'
const emits = defineEmits(['close'])
const formRef = ref(null)
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})
const form = reactive({
  value: props.value ? props.value.value : '',
  remark: props.value ? props.value.remark : '',
  id: props.value ? props.value.id : ''
})
const isEdit = !!props.value.id

const rules = {
  value: [{ required: true, message: '请输入行业名称', trigger: 'blur' }],
}

const onSubmit = async () => {
  if (!formRef.value) return

  const valid = await formRef.value.validate()
  if (!valid) {
    ElMessage.error('请填写所有必填字段')
    return false
  }
  const url = isEdit ? ConfigApi.updateStatusConfig : ConfigApi.addsubconfig
  await axios.post(url, { ...form, name: 'CompanyCate' })
  ElMessage.success('表单提交成功')
  emits('close')
}
</script>

<style lang="less">
.new-account-form {
  max-width: 450px;
  margin: 0 auto;
  padding: 20px 0;


  :deep(.el-form-item__label) {
    font-weight: bold;
  }

  :deep(.el-input__inner),
  :deep(.el-select .el-input__inner) {
    border-radius: 4px;
  }

  .submit-button {
    width: 100%;
    padding: 12px 20px;
    font-size: 16px;
    border-radius: 4px;
  }
}
</style>