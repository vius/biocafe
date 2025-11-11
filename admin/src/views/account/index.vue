<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="公司" v-if="isSuperAdmin">
          <SelectShop v-model="state.query.shopId"></SelectShop>
        </el-form-item>
        <el-form-item label="用户名">
          <el-input v-model="state.query.nickName" placeholder="请输入用户名" clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="state.query.phone" placeholder="请输入手机号" clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="state.query.role">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in CompanyRoleMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <section class="flex justify-end">
      <el-button type="primary" @click="addItem">新增账号</el-button>
    </section>
    <el-table :data="state.list">
      <el-table-column type="index" width="50" />
      <el-table-column prop="uid" label="用户ID" />
      <el-table-column prop="nickName" label="用户名" />
      <el-table-column prop="phone" label="手机号" width="120" />
      <el-table-column prop="shopName" label="所属公司" />
      <el-table-column prop="userTypeText" label="账号类型" width="120" />
      <el-table-column prop="userRoleNames" label="角色" width="120" />
      <el-table-column prop="updateTime" label="最近修改时间" width="170" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">编辑授权</el-button>
          <el-button size="small" type="danger" link @click="handleReset(scope.row)">重置密码</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn"
        :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section>
  </section>
  <el-dialog v-model="editDialog.show" :title="editDialog.title" width="550px" :destroy-on-close="true">
    <Edit :value="editDialog.data" @close="closeEditDialog"></Edit>
  </el-dialog>
  <el-dialog v-model="resetPwdDialog.show" :title="resetPwdDialog.title" width="380px" :destroy-on-close="true">
    <ResetPassword :value="resetPwdDialog.data" @close="closeResetPwssword"></ResetPassword>
  </el-dialog>
</template>

<script setup>
import { reactive } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import userApi from '@/api/admin/user'
import { timeFormat } from '@/utils/index'
import Edit from './edit.vue'
import SelectShop from '@/components/search-shop/index.vue'
import ResetPassword from './resetPassword.vue'
import { useUser } from '@/hooks/useUser'
const { isSuperAdmin } = useUser()
const { CompanyRoleMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList(userApi.list, {
  shopId: '',
  role: -1,
  nickName: '',
  phone: '',
})
const editDialog = reactive({
  title: '新增账号',
  data: {},
  show: false
})
const resetPwdDialog = reactive({
  title: '重置密码',
  data: {},
  show: false
})
const closeEditDialog = () => {
  queryList()
  editDialog.show = false
}
const addItem = () => {
  editDialog.show = true
  editDialog.data = {}
  editDialog.title = '新增账号'
}
const handleEdit = (row) => {
  editDialog.show = true
  editDialog.data = {
    ...row
  }
  editDialog.title = '编辑账号'
}
const handleReset = (row) => {
  resetPwdDialog.show = true
  resetPwdDialog.data = row.uid
}
const closeResetPwssword = (refresh) => {
  resetPwdDialog.show = false
  if (refresh) {
    queryList()
  }
}

</script>

<style></style>