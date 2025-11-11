<template>
    <el-form :model="form" :rules="rules" ref="formRef" label-width="120px" class="base-form">
        <el-form-item label="证书名称" prop="certificateName">
            <el-input v-model="form.certificateName" placeholder="请输入证书名称" />
        </el-form-item>
        <el-form-item label="证书编号" prop="certificateNumber">
            <el-input v-model="form.certificateNumber" placeholder="请输入证书编号" />
        </el-form-item>
        <el-form-item label="证书类型" prop="certificateType">
            <el-input v-model="form.certificateType" placeholder="请输入证书类型" />
        </el-form-item>
        <el-form-item label="获取时间" prop="certificateIssueTime">
            <el-date-picker v-model="form.certificateIssueTime" type="datetime" placeholder="请选择获取时间"
                style="width: 100%" format="YYYY-MM-DD HH:mm:ss" value-format="X" />
        </el-form-item>
        <el-form-item label="获取人名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入获取人名称" />
        </el-form-item>
        <el-form-item label="身份证号" prop="cardNumber">
            <el-input v-model="form.cardNumber" placeholder="请输入身份证号（可选）" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
            <el-input v-model="form.phone" placeholder="请输入获取人手机号" />
        </el-form-item>
        <div class="dialog-footer">
            <el-button @click="emit('close', false)">取消</el-button>
            <el-button type="primary" @click="handleSubmit" :loading="submitting">
                确认
            </el-button>
        </div>
    </el-form>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { ElMessage } from 'element-plus'
import axios from '@/utils/axios'
import certificateApi from '@/api/admin/certificate'

const props = defineProps({
    value: {
        type: Object,
        default: () => ({})
    }
})

const emit = defineEmits(['close'])

const formRef = ref()
const submitting = ref(false)

const form = reactive({
    certificateName: '',
    certificateNumber: '',
    certificateType: '',
    certificateIssueTime: '',
    name: '',
    cardNumber: '',
    phone: '',
})

const rules = {
    certificateName: [
        { required: true, message: '请输入证书名称', trigger: 'blur' }
    ],
    certificateNumber: [
        { required: true, message: '请输入证书编号', trigger: 'blur' }
    ],
    certificateType: [
        { required: true, message: '请输入证书类型', trigger: 'blur' }
    ],
    certificateIssueTime: [
        { required: true, message: '请选择获取时间', trigger: 'change' }
    ],
    name: [
        { required: true, message: '请输入获取人名称', trigger: 'blur' }
    ],
    phone: [
        { required: true, message: '请输入获取人手机号', trigger: 'blur' }
    ]
}

const resetForm = () => {
    Object.assign(form, {
        certificateName: '',
        certificateNumber: '',
        certificateType: '',
        certificateIssueTime: '',
        name: '',
        cardNumber: '',
        phone: '',
    })
}
// 监听value变化，同步表单数据
watch(() => props.value, (newValue) => {
    if (newValue && Object.keys(newValue).length > 0) {
        Object.assign(form, {
            certificateName: newValue.certificateName || '',
            certificateNumber: newValue.certificateNumber || '',
            certificateType: newValue.certificateType || '',
            certificateIssueTime: newValue.certificateIssueTime || '',
            name: newValue.name || '',
            cardNumber: newValue.cardNumber || '',
            phone: newValue.phone || '',
        })
    } else {
        resetForm()
    }
}, { immediate: true })


const handleSubmit = async () => {
    if (!formRef.value) return

    try {
        await formRef.value.validate()
        submitting.value = true

        // 提交数据
        const data = {
            certificateName: form.certificateName,
            certificateNumber: form.certificateNumber,
            certificateType: form.certificateType,
            certificateIssueTime: +form.certificateIssueTime,
            name: form.name,
            cardNumber: form.cardNumber,
            phone: form.phone,
            id: props.value?.id || undefined
        }

        await axios.post(certificateApi.save, data)
        ElMessage.success('操作成功')
        emit('close', true)
    } catch (error) {
        console.error('提交失败:', error)
    } finally {
        submitting.value = false
    }
}
</script>

<style scoped>
.dialog-footer {
    text-align: right;
}
</style>