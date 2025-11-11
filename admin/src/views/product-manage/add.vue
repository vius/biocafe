<template>
  <div class="page-container justify-start product-form p-6">
    <el-form :model="formData" :rules="rules" ref="formRef" label-width="150px" class="max-w-xl">
      <el-form-item label="归属企业" prop="shopId">
        <SelectShop v-model="formData.shopId" @change="updateShopInfo"></SelectShop>
      </el-form-item>
      <el-form-item label="商品分类" prop="classId">
        <SelectProductClass v-model="formData.classId"></SelectProductClass>
      </el-form-item>
      <el-form-item label="产品名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="产品主图" prop="url">
        <ImageUpload v-model:url="formData.url" :limit="5" tips="大小不超过2M；最多支持上传5张。">
        </ImageUpload>
      </el-form-item>
      <el-form-item label="产品规格" prop="skuList">
        <div class="mb-4">
          <el-button type="primary" @click="addSpecification">添加规格</el-button>
        </div>
        <el-table :data="formData.skuList" border>
          <el-table-column label="规格" prop="spec" width="120">
            <template #default="{ row }">
              <el-input v-model="row.name" placeholder="请输入" />
            </template>
          </el-table-column>
          <el-table-column label="价格" prop="price" width="210">
            <template #default="{ row }">
              <el-input-number v-model="row.price" placeholder="请输入" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120">
            <template #default="{ $index }">
              <el-button type="danger" link @click="removeSpecification($index)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
      <el-form-item label="基本信息" prop="info">
        <el-input v-model="formData.info" type="textarea" rows="4" placeholder="请输入基本信息" />
      </el-form-item>
      <el-form-item label="产品详情" prop="detail">
        <el-input v-model="formData.detail" type="textarea" rows="4" placeholder="请输入文案描述" />
      </el-form-item>
      <el-form-item label="" props="detailUrl">
        <ImageUpload v-model:url="formData.detailUrl" :limit="5" tips="大小不超过2M；最多支持上传5张。"></ImageUpload>
      </el-form-item>
      <el-form-item label="联系人">
        <el-input v-model="formData.connection.name" placeholder="请输入联系人" />
      </el-form-item>
      <el-form-item label="手机号">
        <el-input v-model="formData.connection.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="公司地址">
        <el-input v-model="formData.connection.address" placeholder="请输入公司地址" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">保存</el-button>
        <el-button @click="goback">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import SelectProductClass from '@/components/select-product-class/index.vue';
import SelectShop from '@/components/search-shop/index.vue'
import ImageUpload from '@/components/image-upload/index.vue'
import { useRouter, useRoute } from 'vue-router'
import ShopApi from '@/api/admin/shop'
import GoodsApi from '@/api/admin/goods'
import axios from '@/utils/axios'
import { useHeaderState } from '@/hooks/useHeaderState'
const route = useRoute()
const router = useRouter()
const { spuId } = route.query
const { updateHasBack, updatePageName } = useHeaderState()
updateHasBack(true)
updatePageName(spuId ? '编辑产品' : '新建产品')

const formRef = ref(null)
const formData = reactive({
  shopId: '',
  classId: '',
  name: '',
  url: '',
  skuList: [],
  info: '',
  detail: '',
  detailUrl: '',
  connection: {
    name: '',
    phone: '',
    address: ''
  }
})
const getProductDetail = async () => {
  const data = await axios.get(GoodsApi.info, { spuId })
  Object.assign(formData, {
    ...data
  })
}
if (spuId) {
  getProductDetail()
}
const updateShopInfo = async (id) => {
  if (id) {
    const data = await axios.get(ShopApi.info, {
      id
    })
    const { connection = {} } = data
    formData.connection = {
      name: connection.contact,
      phone: connection.phone,
      address: connection.address
    }
  }
}

const rules = {
  shopId: [{ required: true, message: '请选择归属企业', trigger: 'change' }],
  classId: [{ required: true, message: '请选择商品分类', trigger: 'change' }],
  name: [{ required: true, message: '请输入产品名称', trigger: 'blur' }],
  url: [{ required: true, message: '请上传产品主图', trigger: 'change' }],
  skuList: [{ required: true, message: '请添加产品规格', trigger: 'blur' }],
  detail: [{ required: true, message: '请输入文案描述', trigger: 'change' }],
  info: [{ required: true, message: '请请输入基本信息', trigger: 'change' }],
}

const addSpecification = () => {
  formData.skuList.push({ name: '', price: '' })
}

const removeSpecification = (index) => {
  formData.skuList.splice(index, 1)
}

const submitForm = async () => {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) {
    ElMessage.error('请正确填写表单')
    return
  }
  try {
    const length = formData.skuList.length
    if (!length) {
      ElMessage.error('请添加产品规格')
      return
    }
    const specNames = formData.skuList.map(spec => {
      return spec.name ? spec.name.trim() : spec.name
    })
    const hasEmptySpec = specNames.some(name => !name)
    if (hasEmptySpec) {
      ElMessage.error('规格不能为空')
      return
    }
    const hasDuplicateSpec = specNames.length !== new Set(specNames).size
    if (hasDuplicateSpec) {
      ElMessage.error('规格不能重复')
      return
    }
  } catch (error) {
    ElMessage.error('请检查表单填写是否完整')
  }
  const { id } = route.query
  console.log('Form data:', formData)
  await axios.post(GoodsApi.add, {
    ...formData,
    id
  })
  ElMessage.success('提交成功')
  goback()
}

const goback = () => {
  router.replace({
    path: '/product-manage'
  })
}
</script>

<style lang="less" scoped>
.product-form {
  :deep(.el-form-item__label) {
    font-weight: bold;
  }

  :deep(.el-upload-list) {
    max-width: 360px;
  }

  :deep(.el-cascader) {
    width: 100%;
  }
}
</style>