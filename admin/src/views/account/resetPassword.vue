<template>
  <section class="px-8 py-4">
    <el-form :model="form" :rules="rules" ref="formRef">
      <el-form-item prop="newpassword">
        <el-input v-model="form.newpassword" type="newpassword" placeholder="请输入新密码，至少6个字符" show-newpassword>
          <template #prefix>
            <el-icon>
              <Lock />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="confirmpassword">
        <el-input v-model="form.confirmpassword" type="newpassword" placeholder="请确认新密码" show-newpassword>
          <template #prefix>
            <el-icon>
              <Lock />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
    </el-form>
    <section class="mt-6">
      <el-button type="primary" @click="submitForm" class="w-full">完成</el-button>
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Lock } from '@element-plus/icons-vue'
import userApi from '@/api/admin/user'
import axios from '@/utils/axios'
const visible = ref(false)
const formRef = ref()
const props = defineProps({
  value: {
    type: Number,
    default: 0
  }
})
const emit = defineEmits('close')
const form = reactive({
  newpassword: '',
  confirmpassword: ''
})

const rules = {
  newpassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少为6个字符', trigger: 'blur' }
  ],
  confirmpassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.newpassword) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

const submitForm = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      await axios.post(userApi.repassword, {
        newpassword: form.newpassword,
        uid: props.value
      })
      ElMessage.success('密码重置成功')
      closeModal(true)
    } else {
      ElMessage.error('请正确填写表单')
    }
  })
}

const closeModal = (refresh) => {
  visible.value = false
  emit('close', refresh)
}

</script>

<style scoped>
/* You can add any additional styles here */
</style>