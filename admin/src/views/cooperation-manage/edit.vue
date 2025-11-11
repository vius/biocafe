<template>
  <div class="new-account-form">
    <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="onSubmit" label-width="100px">
      <el-form-item label="合作方类型" prop="resourceType">
        <el-select v-model="form.resourceType" placeholder="请选择" :disabled="isEdit">
          <el-option v-for="item in CooperationTypeMap" :key="item.value" :label="item.label"
            :value="item.value"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="展示顺序" prop="sort">
        <el-input-number v-model="form.sort" :step="1" :precision="0" />
      </el-form-item>
      <el-form-item label="合作企业" prop="rId">
        <SelectShop v-model="form.rId"></SelectShop>
      </el-form-item>
      <el-form-item label="展示名称" prop='name'>
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="图片" prop='pic'>
        <ImageUpload v-model:url="form.pic" :limit="1" tips="说明：大小不超过2M；只能上传1张"></ImageUpload>
      </el-form-item>
      <section class="flex justify-end mt-8">
        <el-button @click="close()">取消</el-button>
        <el-button type="primary" native-type="submit">确认</el-button>
      </section>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import SelectShop from '@/components/search-shop/index.vue'
import Api from '@/api/admin/resource'
import axios from '@/utils/axios'
import { useCommonData } from '@/hooks/useCommonData'
import ImageUpload from '@/components/image-upload/index.vue'

const { CooperationTypeMap } = useCommonData()

const emits = defineEmits(['close'])
const formRef = ref(null)
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})
const data = props.value
const form = reactive({
  resourceType: data.resourceType || 3,
  sort: data.sort || '',
  rId: data.rId,
  name: data.name,
  pic: data.pic,
  id: data.id,
})
const fileList = ref([])
if (props.value && props.value.pic) {
  fileList.value = [{
    url: props.value.pic
  }]
}

const isEdit = !!props.value.id

const rules = {
  sort: [{ required: true, message: '请输入展示顺序', trigger: 'blur' }],
  name: [{ required: true, message: '请输入展示名称', trigger: 'change' }],
  rId: [{ required: true, message: '请选择所属企业', trigger: 'change' }],
  resourceType: [{ required: true, message: '请选择合作方类型', trigger: 'change' }],
}
const close = () => {
  emits('close')
}
const onSubmit = () => {
  if (!formRef.value) return

  formRef.value.validate(async (valid) => {
    if (valid) {
      const data = {
        ...form,
        pic: fileList.value[0] ? fileList.value[0].url : ''
      }
      await axios.post(Api.save, { ...form })
      ElMessage.success('表单提交成功')
      close()
    } else {
      console.log('Form validation failed')
      ElMessage.error('请填写所有必填字段')
      return false
    }
  })
}
</script>

<style lang="less" scoped>
.new-account-form {
  max-width: 450px;
  margin: 0 auto;
  padding: 6px 12px 16px 12px;

  :deep(.el-input-number) {
    width: 100%;
  }
}

.hidenUploadTrigger {
  :deep(.el-upload--picture-card) {
    display: none;
  }
}

.el-upload__tip {
  line-height: 18px;
}
</style>