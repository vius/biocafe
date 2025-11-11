<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="更新时间">
          <el-date-picker v-model="applyTime" type="datetimerange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="X" />
        </el-form-item>
        <el-form-item label="岗位名称">
          <el-input v-model="state.query.gangweiName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in ZhaopinStatusMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <section class="flex justify-end">
      <el-button type="primary" @click="addItem">新增岗位</el-button>
    </section>
    <el-table :data="state.list">
      <el-table-column type="index" width="50" />
      <el-table-column prop="gangweiName" label="岗位名称" width="150" />
      <el-table-column prop="gangweiType" label="岗位类型" width="100" />
      <el-table-column prop="hangyeList" label="行业" :formatter="(index, row, value) => { return ArrayListFormat(value, 'companyCateName') }" />
      <el-table-column prop="workAddrList" label="工作地点" width="120" :formatter="(index, row, value) => { return ArrayListFormat(value, 'cityName') }" />
      <el-table-column prop="companyName" label="招聘公司" width="100" />
      <el-table-column prop="statusStr" label="状态" />
      <el-table-column prop="updateAt" label="更新时间" width="160" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="240">
        <template #default="scope">
          <el-button size="small" @click="handleView(scope.row)" link type="primary">查看详情</el-button>
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">编辑</el-button>
          <el-button size="small" type="primary" v-if="scope.row.status === 20" link @click="handleStatus(scope.row.zhaopinId, 10)">启用招聘</el-button>
          <el-button size="small" type="danger" v-else link @click="handleStop(scope.row)">停止招聘</el-button>
          <el-button size="small" @click="handleDelete(scope.row)" link type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn" :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section>
  </section>
  <el-dialog v-model="editDialog.show" :title="titleMap[editDialog.type]" width="550px" :destroy-on-close="true" class="h-[88vh] !mt-[5vh] overflow-auto">
    <Edit :value="editDialog.data" @close="closeEditDialog" :type="editDialog.type"></Edit>
  </el-dialog>
</template>

<script setup>
import { computed, reactive } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue'
import { useList } from './hooks/useList'
import { timeFormat, ArrayListFormat } from '@/utils/index'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from '@/utils/axios'
import Api from '@/api/company/zhaopin'
import Edit from './edit.vue'
import { useCommonData } from '@/hooks/useCommonData'
const { ZhaopinStatusMap } = useCommonData()

const { queryList, getList, state, resetQuery } = useList({
  startTime: '',
  endTime: '',
  gangweiName: '',
  status: -1
})
const applyTime = computed({
  get() {
    return [state.query.startTime, state.query.endTime];
  },
  set(val) {
    const times = val || []
    state.query.startTime = times[0]
    state.query.endTime = times[1]
  }
})
const titleMap = {
  1: '查看岗位',
  2: '新增岗位',
  3: '编辑岗位'
}
const editDialog = reactive({
  type: 1,
  data: {},
  show: false
})
const closeEditDialog = (refresh = false) => {
  if (refresh) {
    queryList()
  }
  editDialog.show = false
}
const addItem = () => {
  editDialog.show = true
  editDialog.data = {}
  editDialog.type = 2
}
const handleView = (data) => {
  editDialog.show = true
  editDialog.data = {
    ...data
  }
  editDialog.type = 1
}
const handleEdit = (row) => {
  editDialog.show = true
  editDialog.data = {
    ...row
  }
  editDialog.type = 3
}
const handleStop = async (row) => {
  await ElMessageBox.confirm(
    '停止招聘后岗位在小程序无法展示，且无法搜索到',
    '停止招聘确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.zhaopinId, 20)
}
const handleDelete = async (row) => {
  await ElMessageBox.confirm(
    '删除后在小程序无法展示，且无法搜索到;删除后无法恢复',
    '删除确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.zhaopinId, 1)
}
const handleStatus = async (zhaopinId, status = 10) => {
  await axios.post(Api.update, {
    zhaopinId,
    status
  })
  const statusMap = {
    10: '启用招聘',
    20: '停止招聘',
    1: '删除'
  }
  ElMessage({
    type: 'success',
    message: `${statusMap[status]}成功`
  })
  queryList()
}
</script>

<style></style>