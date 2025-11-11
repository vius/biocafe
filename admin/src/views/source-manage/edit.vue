<template>
  <div class="new-account-form">
    <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="onSubmit" label-width="100px">
      <el-form-item label="资源位类型" prop="resourceType">
        <el-select v-model="form.resourceType" placeholder="请选择" :disabled="true">
          <el-option v-for="item in SourceTypeMap" :key="item.value" :label="item.label"
            :value="item.value"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="资源位编码" prop="sort">
        <el-input-number v-model="form.sort" :step="1" :precision="0" />
      </el-form-item>
      <el-form-item label="展示有效期" prop='startTime'>
        <el-date-picker v-model="applyTime" type="datetimerange" range-separator="至" start-placeholder="开始日期"
          end-placeholder="结束日期" value-format="X" />
      </el-form-item>
      <template v-if="isEdit">
        <el-form-item label="展示商品" prop="rId">
          <SearchGoods v-model="form.rId" @updateShop="updateShop" :name="props.value.name"></SearchGoods>
        </el-form-item>
        <el-form-item label="所属企业">
          <span>{{ shopName }}</span>
        </el-form-item>
        <el-form-item label="图片" prop='pic'>
          <ImageUpload v-model:url="form.pic" :limit="1" tips="说明：大小不超过2M；只能上传1张"></ImageUpload>
        </el-form-item>
      </template>
      <section class="flex justify-end mt-8">
        <el-button @click="close()">取消</el-button>
        <el-button type="primary" native-type="submit">确认</el-button>
      </section>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import SearchGoods from '@/components/search-goods/index.vue'
import Api from '@/api/admin/resource'
import axios from '@/utils/axios'
import { useCommonData } from '@/hooks/useCommonData'
import ImageUpload from '@/components/image-upload/index.vue'

const { SourceTypeMap } = useCommonData()

const emits = defineEmits(['close'])
const formRef = ref(null)
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})

console.log('props.value', props.value)
const form = reactive({
  resourceType: 2,
  sort: 0,
})
const shopName = ref('')
const isEdit = !!props.value.id
if (isEdit) {
  const data = props.value
  Object.assign(form, {
    resourceType: data.resourceType,
    rId: data.rId,
    startTime: data.startTime || '',
    stopTime: data.stopTime || '',
    sort: data.sort || '',
    id: data.id,
    pic: data.pic
  })
  shopName.value = props.value.shopName
}
const applyTime = computed({
  get() {
    return [form.startTime, form.stopTime];
  },
  set(val) {
    const times = val || []
    form.startTime = times[0] ? +times[0] : undefined
    form.stopTime = times[1] ? +times[1] : undefined
  }
})
const updateShop = (data) => {
  shopName.value = data.shopName
}
const rules = {
  sort: [{ required: true, message: '请输入资源位编码', trigger: 'blur' }],
  rId: [{ required: true, message: '请选择商品', trigger: 'blur' }],
  resourceType: [{ required: true, message: '', trigger: 'change' }],
  startTime: [{ required: true, message: '请选择展示有效期', trigger: 'blur' }],
  pic: [{ required: true, message: '请上传图片', trigger: 'blur' }],
}
const close = () => {
  emits('close')
}
const onSubmit = () => {
  if (!formRef.value) return

  formRef.value.validate(async (valid) => {
    if (valid) {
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
  max-width: 550px;
  margin: 0 auto;
  padding: 6px 12px 16px 12px;

  :deep(.el-input-number) {
    width: 100%;
  }
}
</style>