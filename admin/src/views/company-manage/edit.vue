<template>
  <div class="new-account-form">
    <section class="mb-3">
      <el-alert title="温馨提示：添加完企业信息，需要在账号管理页面设置企业管理员" type="success" :closable="false" />
    </section>
    <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="onSubmit" label-width="80px">
      <el-form-item label="公司名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入公司名称，限制0-30字符" :maxlength="30"></el-input>
      </el-form-item>
      <el-form-item label="所属行业" prop="companyCate">
        <SelectIndustry v-model="form.companyCate"></SelectIndustry>
      </el-form-item>
      <el-form-item label="经营范围" prop="scope">
        <el-input v-model="form.scope" type="textarea" :autosize="{ minRows: 3, maxRows: 5 }"
          placeholder="请输入经营范围，限制0-1000字符" :maxlength="1000"></el-input>
      </el-form-item>
      <el-form-item label="备注" prop="beizhu">
        <el-input v-model="form.beizhu" type="textarea" :autosize="{ minRows: 3, maxRows: 5 }"
          placeholder="请输入备注信息"></el-input>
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
import Api from '@/api/admin/shop'
import axios from '@/utils/axios'
import SelectIndustry from '@/components/search-industry/index.vue'

const emits = defineEmits(['close'])
const formRef = ref(null)
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})
const form = reactive({
  name: props.value.name,
  beizhu: props.value.beizhu,
  companyCate: props.value.companyCate,
  scope: props.value.scope,
  id: props.value.id
})
const isEdit = !!props.value.id

const rules = {
  value: [{ required: true, message: '请输入公司名', trigger: 'change' }],
  companyCate: [{ required: true, message: '请选择所属行业', trigger: 'blur' }],
  scope: [{ required: true, message: '请输入经营范围', trigger: 'change' }],
}

const onSubmit = async () => {
  if (!formRef.value) return

  const valid = await formRef.value.validate()
  if (!valid) {
    ElMessage.error('请填写所有必填字段')
    return false
  }
  await axios.post(Api.add, { ...form })
  ElMessage.success('表单提交成功')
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