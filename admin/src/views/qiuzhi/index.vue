<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="更新时间">
          <el-date-picker v-model="applyTime" type="datetimerange" range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期" value-format="X" />
        </el-form-item>
        <el-form-item label="岗位名称">
          <el-input v-model="state.query.gangweiName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="状态" v-if="isSuperAdmin">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in SearchJobStatusMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-table :data="state.list">
      <el-table-column type="index" width="50" />
      <el-table-column prop="gangweiName" label="岗位名称" width="150" />
      <!-- <el-table-column prop="cityName" label="工作地点" width="120" /> -->
      <!-- <el-table-column prop="hangyeName" label="意向行业" /> -->
      <el-table-column prop="workAddrList" label="工作地点" width="120"
        :formatter="(index, row, value) => { return ArrayListFormat(value, 'cityName') }" />
      <el-table-column prop="hangyeList" label="意向行业"
        :formatter="(index, row, value) => { return ArrayListFormat(value, 'companyCateName') }" />
      <el-table-column prop="lianxiren" label="联系人" />
      <el-table-column prop="phoneStr" label="手机号" width="150">
        <template #default="scope">
          <SecretPhone :phoneNumber="scope.row.phoneStr"></SecretPhone>
        </template>
      </el-table-column>
      <el-table-column prop="gerenDesc" label="个人介绍" width="100" />
      <el-table-column prop="statusStr" label="状态" />
      <el-table-column prop="updateAt" label="更新时间" width="160" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="120" v-if="isSuperAdmin">
        <template #default="scope">
          <el-button size="small" type="primary" v-if="scope.row.status === 20" link
            @click="handleContinue(scope.row)">继续求职</el-button>
          <el-button size="small" type="danger" v-else link @click="handleStop(scope.row)">停止求职</el-button>
          <el-button size="small" @click="handleDelete(scope.row)" link type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn"
        :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue'
import { useList } from './hooks/useList'
import { timeFormat, ArrayListFormat } from '@/utils/index'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from '@/utils/axios'
import Api from '@/api/qiuzhi'
import { useCommonData } from '@/hooks/useCommonData'
import SecretPhone from '@/components/secret-phone/index.vue'
import { useUser } from '@/hooks/useUser'
const { isSuperAdmin } = useUser()
const { SearchJobStatusMap } = useCommonData()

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

const handleStop = async (row) => {
  await ElMessageBox.confirm(
    '直接修改用户数据，请谨慎！',
    '停止求职确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.qiuzhiId, 20)
}
const handleContinue = async (row) => {
  await ElMessageBox.confirm(
    '直接修改用户数据，请谨慎！',
    '继续求职确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.qiuzhiId, 10)
}
const handleDelete = async (row) => {
  await ElMessageBox.confirm(
    `<section class='content'>
      <p><span>1.</span>删除后无法恢复</p>
      <p><span>2.</span>删除后企业将看不到此消息</p>
      <p><span>3.</span>直接修改用户数据，请谨慎</p>
      </section>`,
    '删除确认',
    {
      type: 'warning',
      dangerouslyUseHTMLString: true,
      customClass: 'stop-article-message-box'
    }
  )
  await handleStatus(row.qiuzhiId, 1)
}
const handleStatus = async (qiuzhiId, status = 10) => {
  await axios.post(Api.update, {
    qiuzhiId,
    status
  })
  const statusMap = {
    10: '继续求职',
    20: '停止求职',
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