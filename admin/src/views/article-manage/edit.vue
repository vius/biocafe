<template>
  <div class="new-account-form">
    <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="onSubmit" label-width="80px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="form.title" placeholder="请输入文章标题"></el-input>
      </el-form-item>
      <el-form-item label="文章链接" prop="url">
        <el-input v-model="form.url" placeholder="https://"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="classId">
        <SelectArticleClass v-model="form.classId"></SelectArticleClass>
      </el-form-item>
      <el-form-item label="标签" prop="label">
        <el-select v-model="labels" placeholder="请输入标签名称" multiple allow-create filterable></el-select>
      </el-form-item>
      <el-form-item label="描述介绍" prop="detail">
        <el-input v-model="form.detail" type="textarea" :autosize="{ minRows: 3, maxRows: 5 }"
          placeholder="请输入描述介绍"></el-input>
      </el-form-item>
      <el-form-item label="图片" prop="pic">
        <ImageUpload v-model:url="form.pic"></ImageUpload>
      </el-form-item>
      <section class="mt-8 flex justify-end">
        <el-button @click="close()">取消</el-button>
        <el-button type="primary" native-type="submit">确认</el-button>
      </section>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import Api from '@/api/admin/article'
import axios from '@/utils/axios'
import SelectArticleClass from '@/components/select-article-class/index.vue'
import ImageUpload from '@/components/image-upload/index.vue'
const emits = defineEmits(['close'])
const formRef = ref(null)
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})
const value = props.value || {}
const form = reactive({
  title: value.title,
  detail: value.detail,
  url: value.url,
  classId: value.classId || [],
  label: value.label,
  pic: value.pic
})
const isEdit = !!props.value.id
const labels = computed({
  get() {
    return form.label ? form.label.split(',') : []
  },
  set(val) {
    form.label = val ? val.join(',') : ''
  }
})
const checkUrl = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请输入文章链接'))
  } else {
    callback()
  }
}
const rules = {
  title: [{ required: true, message: '请输入文章名称', trigger: 'change' }],
  url: [
    { required: true, validator: checkUrl, trigger: 'change' }
  ],
  detail: [{ required: true, message: '请输入描述介绍', trigger: 'change' }],
  classId: [{ required: true, message: '请选择文章分类', trigger: 'blur' }]
}

const onSubmit = async () => {
  if (!formRef.value) return

  const valid = await formRef.value.validate()
  if (!valid) {
    ElMessage.error('请填写所有必填字段')
    return false
  }
  if (!form.url.includes('https://mp.weixin.qq.com')) {
    ElMessage.error("只能配置微信内的文章链接")
    return
  }
  const url = isEdit ? Api.update : Api.add
  await axios.post(url, { ...form, id: props.value.id })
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