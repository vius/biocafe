<template>
  <div class="new-account-form">
    <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="onSubmit" label-width="80px">
      <el-form-item label="跟进结果" prop="genjinDesc">
        <el-input v-model="form.genjinDesc" type="textarea" :autosize="{ minRows: 4, maxRows: 8 }" placeholder="请输入"></el-input>
      </el-form-item>
      <section class="mt-8 flex justify-end">
        <el-button @click="close()">取消</el-button>
        <el-button type="primary" native-type="submit">确认</el-button>
      </section>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import companyApi from '@/api/company'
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
  applyId: props.value.applyId,
  genjinDesc: props.value.genjinDesc
})

const rules = {
  genjinDesc: [{ required: true, message: '请输入跟进结果', trigger: 'change' }],
}

const onSubmit = async () => {
  if (!formRef.value) return

  const valid = await formRef.value.validate()
  if (!valid) {
    ElMessage.error('请填写所有必填字段')
    return false
  }
  await axios.post(companyApi.ApplyResult, { ...form })
  ElMessage.success('提交成功')
  close(true)
}
const close = (refresh = false) => {
  emits('close', refresh)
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