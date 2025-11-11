<template>
  <div class="page-container w-full p-6">
    <el-form :model="form" :rules="rules" ref="formRef" label-width="120px" class="bg-white p-6 rounded-lg">
      <!-- Store pic -->
      <el-form-item label="店铺头像" prop="pic">
        <ImageUpload v-model:url="form.pic" :limit="1"></ImageUpload>
      </el-form-item>
      <!-- Business Scope -->
      <el-form-item label="经营范围" prop="scope">
        <el-input type="textarea" v-model="form.scope" :rows="4" placeholder="请输入经营范围" />
      </el-form-item>

      <!-- Company Introduction -->
      <el-form-item label="公司介绍" prop="detail">
        <el-input type="textarea" v-model="form.detail" :rows="4" placeholder="请输入公司介绍" />
      </el-form-item>

      <!-- Business licenseUrl -->
      <el-form-item label="营业执照" prop="licenseUrl">
        <ImageUpload v-model:url="form.licenseUrl" :limit="1" tips="大小不超过2M；最多支持上传1张">
        </ImageUpload>
      </el-form-item>

      <!-- Contact Information -->
      <div class="contact-section mt-8">
        <h3 class="text-lg font-medium mb-4">联系我们</h3>

        <el-form-item label="联系人">
          <el-input v-model="form.connection.contact" placeholder="请输入" />
        </el-form-item>

        <el-form-item label="联系电话">
          <el-input v-model="form.connection.phone" placeholder="请输入座机号码" />
        </el-form-item>

        <el-form-item label="手机号">
          <el-input v-model="form.connection.phoneNumber" placeholder="请输入" />
        </el-form-item>

        <el-form-item label="微信号">
          <el-input v-model="form.connection.wechat" placeholder="请输入" />
        </el-form-item>

        <el-form-item label="qq群">
          <el-input v-model="form.connection.qq" placeholder="请输入" />
        </el-form-item>

        <el-form-item label="微信公众号" prop="wechatPublic">
          <el-input v-model="form.connection.wechatPublic" placeholder="请输入微信公众号名称" />
        </el-form-item>

        <el-form-item label="联系地址" prop="address">
          <el-input v-model="form.connection.address" placeholder="请输入详细地址" />
        </el-form-item>
      </div>

      <!-- Submit Button -->
      <el-form-item>
        <el-button type="primary" @click="submitForm">提交</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import ImageUpload from '@/components/image-upload/index.vue'
import { useRoute, useRouter } from 'vue-router'
import axios from '@/utils/axios'
import Api from '@/api/admin/shop'
import { useHeaderState } from '@/hooks/useHeaderState'
import { useUser } from '@/hooks/useUser'
const { state } = useHeaderState()
const { info } = useUser()
const route = useRoute()
const router = useRouter()
const shopId = computed(() => {
  if (route.query.shopId) {
    return route.query.shopId
  }
  return info.value.shopId
})
const formRef = ref(null)
const form = reactive({
  pic: '',
  scope: '',
  detail: '',
  licenseUrl: '',
  connection: {
    "contact": "",
    "phone": "",
    "phoneNumber": "",
    "address": "",
    "wechat": "",
    "qq": "",
    "wechatPublic": ""
  }
})
const getDetail = async () => {
  const data = await axios.get(Api.info, { id: shopId.value })
  Object.assign(form, {
    ...data
  })
}
if (shopId.value) {
  getDetail()
}
const rules = {
  pic: [
    { required: true, message: '请上传店铺头像', trigger: 'blur' }
  ],
  scope: [
    { required: true, message: '请输入经营范围', trigger: 'blur' }
  ],
  detail: [
    { required: true, message: '请输入公司介绍', trigger: 'blur' }
  ],
}

const submitForm = async () => {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
  } catch (error) {
    ElMessage.error('请检查表单填写是否正确')
  }
  await axios.post(Api.add, { ...form })
  ElMessage.success('提交成功')
  if (state.hasBack) {
    router.back()
  }
}

const resetForm = () => {
  if (!formRef.value) return
  formRef.value.resetFields()
}
</script>

<style scoped>
.avatar-uploader,
.licenseUrl-uploader {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  width: 300px;
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar-uploader:hover,
.licenseUrl-uploader:hover {
  border-color: #409eff;
}

.avatar-uploader-icon,
.licenseUrl-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100%;
  height: 100%;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar,
.licenseUrl {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>