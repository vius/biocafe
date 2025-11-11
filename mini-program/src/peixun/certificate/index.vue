<template>
    <section class="v2-theme">
        <section v-if="!queryResult && !isEmpty">
            <nut-form class="px-3" v-if="!queryResult">
                <nut-form-item label="姓名" prop="name">
                    <nut-input v-model="formData.name" placeholder="请输入姓名" type="text" input-align="right"
                        @input="handleInputChange" />
                </nut-form-item>

                <nut-form-item label="身份证号" prop="cardNumber">
                    <nut-input v-model="formData.cardNumber" placeholder="请输入身份证号" input-align="right" type="text"
                        @input="handleInputChange" />
                </nut-form-item>

                <nut-form-item label="证书号" prop="certificateNumber">
                    <nut-input v-model="formData.certificateNumber" placeholder="请输入证书号" input-align="right" type="text"
                        @input="handleInputChange" />
                </nut-form-item>
            </nut-form>

            <div class="mt-2 px-4">
                <p class="pl-2 text-xs text-gray-400 my-3">注：以下三项输入任意两项即可查询</p>
                <nut-button type="primary" block :disabled="!canQuery" @click="handleQuery">
                    查询
                </nut-button>
            </div>
        </section>
        <div v-else>
            <!-- 查询结果 -->
            <div v-if="queryResult" class="mt-4 bg-white rounded-xl p-4">
                <h3 class="text-lg font-medium mb-3 text-center">查询结果</h3>
                <div class="space-y-2 !text-sm result-container">
                    <div v-if="queryResult.certificateName" class="flex justify-between">
                        <span class="text-gray-600">证书名称：</span>
                        <span>{{ queryResult.certificateName }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">证书编号：</span>
                        <span>{{ queryResult.certificateNumber || '-' }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">获取人：</span>
                        <span>{{ queryResult.name || '-' }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">获取人手机号：</span>
                        <span>{{ queryResult.phone || '-' }}</span>
                    </div>
                    <div v-if="queryResult.issueDate" class="flex justify-between">
                        <span class="text-gray-600">获取时间：</span>
                        <span>{{ queryResult.issueDate }}</span>
                    </div>
                    <div v-if="queryResult.status" class="flex justify-between">
                        <span class="text-gray-600">状态：</span>
                        <nut-tag :type="queryResult.status === 1 ? 'primary' : 'danger'"> {{
                            getStatusText(queryResult.status) }}</nut-tag>
                    </div>
                </div>
            </div>
            <div v-if="isEmpty">
                <nut-empty></nut-empty>
            </div>
            <div class="mt-8 px-4">
                <nut-button type="primary" block @click="handleReset">
                    重新查询
                </nut-button>
            </div>
        </div>
    </section>
</template>

<script setup>
import { showToast } from "@tarojs/taro";
import request from "@/utils/request";

const formData = ref({
    name: '',
    cardNumber: '',
    certificateNumber: ''
});
const isEmpty = ref(false);
const queryResult = ref(null);
const handleReset = () => {
    isEmpty.value = false;
    queryResult.value = null;
    formData.value = {
        name: '',
        cardNumber: '',
        certificateNumber: ''
    };
}
// 判断是否满足查询条件（至少填写两个字段）
const canQuery = computed(() => {
    const filledFields = Object.values(formData.value).filter(val => val.trim() !== '').length;
    return filledFields >= 2;
});

const handleInputChange = () => {
    // 每次输入变化时，清空之前的结果
    queryResult.value = null;
};

const handleQuery = async () => {
    if (!canQuery.value) {
        showToast({
            title: "请至少填写两个查询条件",
            icon: "none",
        });
        return;
    }

    try {
        // 准备查询参数
        const queryParams = {};
        if (formData.value.name.trim()) {
            queryParams.name = formData.value.name.trim();
        }
        if (formData.value.cardNumber.trim()) {
            queryParams.cardNumber = formData.value.cardNumber.trim();
        }
        if (formData.value.certificateNumber.trim()) {
            queryParams.certificateNumber = formData.value.certificateNumber.trim();
        }

        const response = await request({
            url: "queryCertificate",
            method: "GET",
            data: queryParams
        });

        if (response) {
            queryResult.value = response;
        } else {
            queryResult.value = null;
        }
    } catch (error) {
        queryResult.value = null;
        isEmpty.value = true
    }
};


const getStatusText = (status) => {
    switch (status) {
        case 1:
            return '有效';
        case 2:
            return '无效';
        default:
            return status || '-';
    }
};
</script>

<style lang="less">
.nut-form-item {
    .nut-form-item__label {
        font-weight: 500;
        color: #333;
    }
}

.result-container {
    .h5-span {
        font-size: 14px !important;
    }
}
</style>