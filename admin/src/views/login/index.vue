<template>
  <div class="login-container w-full">
    <el-card class="login-card">
      <section class="flex flex-col items-center h-[350px]">
        <img class="logo w-24 h-24 rounded-full border-gray-300 mb-3" :src="Logo" />
        <section class="w-96 px-12">
          <el-tabs v-model="activeTab">
            <el-tab-pane label="手机验证码登录" name="phoneCode">
            </el-tab-pane>
            <el-tab-pane label="手机密码登录" name="phonePassword">
            </el-tab-pane>
          </el-tabs>
          <el-form :model="phoneCodeForm" :rules="phoneCodeRules" ref="phoneCodeFormRef" v-if="activeTab === 'phoneCode'">
            <el-form-item prop="phone">
              <el-input v-model="phoneCodeForm.phone" placeholder="请输入手机号">
                <template #prefix>
                  <el-icon>
                    <iphone />
                  </el-icon>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="code">
              <el-input v-model="phoneCodeForm.code" placeholder="请输入验证码">
                <template #prefix>
                  <el-icon>
                    <key />
                  </el-icon>
                </template>
                <template #append>
                  <el-button :disabled="isCodeSent" @click="sendCode(1)">
                    {{ codeBtnText }}
                  </el-button>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submitPhoneCode" :loading="loading" class="submit-btn">登录</el-button>
            </el-form-item>
          </el-form>

          <el-form :model="phonePasswordForm" :rules="phonePasswordRules" ref="phonePasswordFormRef" v-else>
            <el-form-item prop="phone">
              <el-input v-model="phonePasswordForm.phone" placeholder="请输入手机号">
                <template #prefix>
                  <el-icon>
                    <iphone />
                  </el-icon>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input v-model="phonePasswordForm.password" type="password" placeholder="请输入密码">
                <template #prefix>
                  <el-icon>
                    <lock />
                  </el-icon>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submitPhonePassword" :loading="loading" class="submit-btn">登录</el-button>
            </el-form-item>
            <div class="reset-password-link">
              <el-button type="text" @click="showResetPasswordDialog = true">忘记密码？</el-button>
            </div>
          </el-form>
        </section>
      </section>

      <el-dialog v-model="showResetPasswordDialog" title="设置新密码" width="35%" destroy-on-close>
        <el-form :model="resetPasswordForm" :rules="resetPasswordRules" ref="resetPasswordFormRef">
          <el-form-item prop="phone">
            <el-input v-model="resetPasswordForm.phone" placeholder="请输入手机号">
              <template #prefix>
                <el-icon>
                  <iphone />
                </el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="newPassword">
            <el-input v-model="resetPasswordForm.newPassword" type="password" placeholder="请输入新密码">
              <template #prefix>
                <el-icon>
                  <lock />
                </el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="confirmPassword">
            <el-input v-model="resetPasswordForm.confirmPassword" type="password" placeholder="请确认新密码">
              <template #prefix>
                <el-icon>
                  <check />
                </el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="code">
            <el-input v-model="resetPasswordForm.code" placeholder="请输入验证码">
              <template #prefix>
                <el-icon>
                  <key />
                </el-icon>
              </template>
              <template #append>
                <el-button :disabled="isCodeSent" @click="sendCode(2)">
                  {{ codeBtnText }}
                </el-button>
              </template>
            </el-input>
          </el-form-item>
        </el-form>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="showResetPasswordDialog = false">取消</el-button>
            <el-button type="primary" @click="submitResetPassword" :loading="loading">
              确认重置
            </el-button>
          </span>
        </template>
      </el-dialog>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Iphone, Key, Lock, Check } from '@element-plus/icons-vue'
import axios from '@/utils/axios'
import { generateSign } from '@/utils'
import UserApi from '@/api/user'
import { useRouter } from 'vue-router'
import Logo from '@/assets/logo.png'
import { setUserInfo } from '@/hooks/useUser'
const router = useRouter()
const activeTab = ref('phoneCode')
const loading = ref(false)
const isCodeSent = ref(false)
const codeBtnText = ref('发送验证码')
const showResetPasswordDialog = ref(false)
let codeTimer = null

const phoneCodeForm = reactive({
  phone: '',
  code: ''
})

const phonePasswordForm = reactive({
  phone: '',
  password: ''
})

const resetPasswordForm = reactive({
  phone: '',
  code: '',
  newPassword: '',
  confirmPassword: ''
})

const phoneCodeFormRef = ref(null)
const phonePasswordFormRef = ref(null)
const resetPasswordFormRef = ref(null)

const validatePhone = (rule, value, callback) => {
  if (!/^1[3-9]\d{9}$/.test(value)) {
    callback(new Error('请输入正确的手机号'))
  } else {
    callback()
  }
}

const validatePassword = (rule, value, callback) => {
  if (value.length < 6) {
    callback(new Error('密码长度不能少于6位'))
  } else {
    callback()
  }
}

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== resetPasswordForm.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const phoneCodeRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { validator: validatePhone, trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { len: 4, message: '验证码长度应为4位', trigger: 'blur' }
  ]
}

const phonePasswordRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { validator: validatePhone, trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { validator: validatePassword, trigger: 'blur' }
  ]
}

const resetPasswordRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { validator: validatePhone, trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { len: 4, message: '验证码长度应为4位', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { validator: validatePassword, trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const sendCode = async (type = 1) => {
  let phone = ''
  if (activeTab.value === 'phoneCode') {
    phone = phoneCodeForm.phone
  } else {
    phone = resetPasswordForm.phone
  }

  if (!/^1[3-9]\d{9}$/.test(phone)) {
    ElMessage.error('请输入正确的手机号')
    return
  }
  await axios.post(UserApi.getphonevercode, {
    phone,
    type,
    ...generateSign()
  })
  ElMessage.success('验证码已发送，请注意查收')
  isCodeSent.value = true
  let countdown = 60
  codeBtnText.value = `${countdown}s后重新发送`
  codeTimer = setInterval(() => {
    countdown--
    codeBtnText.value = `${countdown}s后重新发送`
    if (countdown === 0) {
      clearInterval(codeTimer)
      isCodeSent.value = false
      codeBtnText.value = '发送验证码'
    }
  }, 1000)
}

const submitPhoneCode = () => {
  phoneCodeFormRef.value.validate((valid) => {
    if (valid) {
      login({
        phone: phoneCodeForm.phone,
        vercode: phoneCodeForm.code,
      })
    }
  })
}

const submitPhonePassword = () => {
  phonePasswordFormRef.value.validate((valid) => {
    if (valid) {
      login({
        phone: phonePasswordForm.phone,
        password: phonePasswordForm.password,
      })
    }
  })
}

const login = (data = {}) => {
  loading.value = true
  axios.post(UserApi.login, {
    ...data,
    ...generateSign()
  }).then(res => {
    ElMessage.success('登录成功')
    console.log('hahahaha0', res)
    setUserInfo(res)
    router.replace('/')
  }).finally(() => {
    loading.value = false
  })
}

const submitResetPassword = () => {
  resetPasswordFormRef.value.validate(async (valid) => {
    if (valid) {
      if (resetPasswordForm.newPassword !== resetPasswordForm.confirmPassword) {
        ElMessage.error('两次输入的密码不一致，请重新输入')
        return
      }
      loading.value = true
      await axios.post(UserApi.resetPassword, {
        phone: resetPasswordForm.phone,
        newpassword: resetPasswordForm.newPassword,
        vercode: resetPasswordForm.code,
        ...generateSign()
      }).finally(() => {
        loading.value = false
      })
      ElMessage.success('重置密码成功！')
      showResetPasswordDialog.value = false
    }
  })
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f0f2f5;
}

.login-card {
  width: 400px;
}

.submit-btn {
  width: 100%;
}

.reset-password-link {
  text-align: right;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
}
</style>