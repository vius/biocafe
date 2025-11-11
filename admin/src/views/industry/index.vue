<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="行业名称">
          <el-input v-model="state.query.value" placeholder="请输入行业名称"></el-input>
        </el-form-item>
        <el-form-item label="行业编码">
          <el-input v-model="state.query.id" placeholder="请输入行业编码" clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in StopOrUseStatusMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <section class="flex justify-end">
      <el-button type="primary" @click="addItem">新建</el-button>
    </section>
    <el-table :data="state.list">
      <el-table-column type="index" width="50" />
      <el-table-column prop="value" label="行业名称" min-width="120" />
      <el-table-column prop="id" label="行业编码" min-width="130" />
      <el-table-column prop="statusText" label="状态" min-width="100" />
      <el-table-column prop="remark" label="备注" />
      <el-table-column fixed="right" label="操作" width="100">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">编辑</el-button>
          <el-button size="small" type="primary" v-if="scope.row.status === 2" link @click="handleStatus(scope.row.id, 1)">启用</el-button>
          <el-button size="small" type="danger" v-else link @click="handleStop(scope.row)">停用</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn" :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section>
  </section>
  <el-dialog v-model="editDialog.show" :title="editDialog.title" width="550px" :destroy-on-close="true">
    <Edit :value="editDialog.data" @close="closeEditDialog"></Edit>
  </el-dialog>
</template>

<script setup>
import { reactive } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import ConfigApi from '@/api/admin/config'
import adminConfigApi from '@/api/admin/config'
import Edit from './edit.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from '@/utils/axios'
const { StopOrUseStatusMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList(ConfigApi.list, {
  value: '',
  status: -1,
  id: ''
})
const editDialog = reactive({
  title: '',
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
  editDialog.title = '新建'
}
const handleEdit = (row) => {
  editDialog.show = true
  editDialog.data = {
    ...row
  }
  editDialog.title = '编辑'
}
const handleStop = async (row) => {
  await ElMessageBox.confirm(
    '停用之后，用户小程序注册、后台新增企业将无法引用此数据；已经引用的数据不受影响',
    '停用确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.id, 2)
}
const handleStatus = async (id, status = 1) => {
  await axios.post(adminConfigApi.updatestatussubconfig, {
    id,
    status
  })
  ElMessage({
    type: 'success',
    message: status === 1 ? '启用成功' : '停用成功!',
  })
  queryList()
}

</script>

<style></style>