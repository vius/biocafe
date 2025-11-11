<template>
  <div class="new-account-form">
    <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="onSubmit" label-width="100px">
      <el-form-item label="账号类型" prop="userType" v-show="isSuperAdmin">
        <el-radio-group v-model="form.userType">
          <el-radio :label="100">企业账号</el-radio>
          <el-radio :label="1">普通账号</el-radio>
          <el-radio :label="1000">平台账号</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="form.phone" placeholder="请输入"></el-input>
      </el-form-item>
      <el-form-item label="用户名" prop="nickName">
        <el-input v-model="form.nickName" placeholder="请输入"></el-input>
      </el-form-item>
      <el-form-item label="企业" prop="shopId" v-if="isShopUser">
        <SelectShop v-model="form.shopId"></SelectShop>
      </el-form-item>
      <el-form-item label="角色" prop="userRoles" v-if="isShopUser">
        <el-select v-model="form.userRoles" placeholder="请选择" multiple>
          <el-option label="企业管理员" :value="101"></el-option>
          <el-option label="店铺运营" :value="103"></el-option>
          <el-option label="HR" :value="102"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="初始密码" prop="initPassword" v-if="!isEdit">
        <el-input v-model="form.initPassword" type="initPassword" placeholder="请输入初始密码"></el-input>
      </el-form-item>
      <el-form-item class="mt-8">
        <el-button type="primary" native-type="submit" class="submit-button">确认提交</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import SelectShop from '@/components/search-shop/index.vue'
import { useUser } from '@/hooks/useUser'
import userApi from '@/api/admin/user'
import axios from '@/utils/axios'
import { validatePhone } from '@/utils/rules'
import { omit } from 'lodash-es'
const { isSuperAdmin } = useUser()
const emits = defineEmits(['close'])
const formRef = ref(null)
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})
const detail = props.value
const form = reactive({
  phone: detail.phone,
  nickName: detail.nickName,
  shopId: detail.shopId,
  userRoles: detail.userRoles || [],
  initPassword: detail.initPassword,
  userType: detail.userType || 100,
  uid: detail.uid
})
const isEdit = !!props.value.uid
const isShopUser = computed(() => {
  return form.userType === 100
})

const rules = {
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }, { validator: validatePhone, trigger: 'blur' }],
  nickName: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  shopId: [{ required: true, message: '请选择企业', trigger: 'change' }],
  userRoles: [{ required: true, message: '请选择角色', trigger: 'change' }],
  initPassword: [{ required: true, message: '请输入初始密码', trigger: 'blur' }, { min: 6, message: '密码长度至少为6个字符', trigger: 'blur' }],
}

const onSubmit = () => {
  if (!formRef.value) return
  formRef.value.validate(async (valid) => {
    if (valid) {
      const data = isShopUser.value ? form : omit(form, ['userRoles', 'shopId'])
      await axios.post(userApi.save, { ...data })
      ElMessage.success('表单提交成功')
      emits('close')
    } else {
      console.log('Form validation failed')
      ElMessage.error('请填写所有必填字段')
      return false
    }
  })
}
</script>

<style lang="less">
.new-account-form {
  max-width: 450px;
  margin: 0 auto;
  padding: 20px 0;

  .form-title {
    font-size: 24px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 20px;
  }

  .account-type-radio {
    display: flex;
    justify-content: space-between;

    :deep(.el-radio__label) {
      font-size: 16px;
    }

    :deep(.el-radio__input.is-checked .el-radio__inner) {
      background-color: #409EFF;
      border-color: #409EFF;
    }
  }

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