<template>
    <section class="page-container">
        <div class="header">
            <el-form inline class="base-form">
                <el-form-item label="证书名称">
                    <el-input v-model="state.query.certificateName" placeholder="请输入证书名称" clearable>
                    </el-input>
                </el-form-item>
                <el-form-item label="获取人">
                    <el-input v-model="state.query.name" placeholder="请输入获取人姓名" clearable>
                    </el-input>
                </el-form-item>
                <el-form-item label="手机号">
                    <el-input v-model="state.query.phone" placeholder="请输入手机号" clearable>
                    </el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="queryList">搜索</el-button>
                    <el-button @click="resetQuery">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <section class="flex justify-end">
            <el-button type="primary" @click="addItem">新增证书</el-button>
        </section>
        <el-table :data="state.list">
            <el-table-column type="index" width="60" label="编号"/>
            <el-table-column prop="certificateName" label="证书名称" min-width="130" />
            <el-table-column prop="certificateNumber" label="证书编号" min-width="180" />
            <el-table-column prop="name" label="获取人" />
            <el-table-column prop="phone" label="手机号" width="120" />
            <el-table-column prop="cardNumber" label="身份证号" width="220">
                <template #default="scope">
                    <SecretPhone :phoneNumber="scope.row.cardNumber" :type="2"></SecretPhone>
                </template>
            </el-table-column>
            <el-table-column prop="certificateIssueTime" label="获取时间" width="170" :formatter="timeFormat" />
            <el-table-column prop="status" label="状态" width="100">
                <template #default="scope">
                    <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">
                        {{ scope.row.status === 1 ? '有效' : '无效' }}
                    </el-tag>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="操作" :width="operationWidth">
                <template #default="scope">
                    <template v-for="button in getOperationButtons(scope.row)" :key="button.text">
                        <el-button size="small" :type="button.type" link @click="button.clickHandler(scope.row)"
                            style="margin-left: 5px">
                            {{ button.text }}
                        </el-button>
                    </template>
                </template>
            </el-table-column>
        </el-table>
        <section class="flex justify-end">
            <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn"
                :total="state.pageInfo.total" @refresh="getList">
            </TemplatePagination>
        </section>
    </section>
    
    <!-- 新增证书弹窗 -->
    <el-dialog v-model="addDialog.show" :title="addDialog.data.id ? '编辑证书' : '新增证书'" width="600px" :destroy-on-close="true">
        <Add :value="addDialog.data" @close="closeAddDialog"></Add>
    </el-dialog>
</template>

<script setup>
import { reactive } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
import { useList } from './hooks/useList';
import { useOperation } from './hooks/useOperation';
import certificateApi from '@/api/admin/certificate'
import { timeFormat } from '@/utils/index'
import SecretPhone from '@/components/secret-phone/index.vue'
import Add from './add.vue'

const { queryList, getList, state, resetQuery } = useList(certificateApi.list, {
    certificateName: '',
    phone: '',
    name: '',
})

const addDialog = reactive({
  show: false,
  data: {}
})
const addItem = () => {
  addDialog.show = true
  addDialog.data = {}
}
const closeAddDialog = (refresh) => {
  addDialog.show = false
  if (refresh) {
    queryList()
  }
}
const { getOperationButtons, width: operationWidth } = useOperation(queryList, addDialog)

</script>

<style></style>