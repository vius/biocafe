<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="更新时间">
          <el-date-picker v-model="updateTime" type="datetimerange" range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期" value-format="X" />
        </el-form-item>
        <el-form-item label="文章标题">
          <el-input v-model="state.query.title" placeholder="请输入文章标题"></el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in ArticleStatusMap" :key="item.value" :label="item.label" :value="item.value" />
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
      <el-table-column prop="title" label="文章标题" width="180" />
      <el-table-column prop="detail" label="描述介绍" width="210" />
      <el-table-column prop="className" label="分类" />
      <el-table-column prop="label" label="标签" width="120" />
      <el-table-column prop="url" label="文章链接" width="210">
        <template #default="scope">
          <el-link :href="scope.row.url" type="primary">{{ scope.row.url }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="pic" label="图片">
        <template #default="scope">
          <el-image v-if="scope.row.pic" :src="scope.row.pic" type="primary" :preview-teleported="true"></el-image>
        </template>
      </el-table-column>
      <el-table-column prop="statusName" label="状态" />
      <el-table-column prop="updateTime" label="更新时间" width="160" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">编辑</el-button>
          <el-button size="small" type="primary" v-if="scope.row.status === 2" link
            @click="handleStatus(scope.row.id, 1)">上架</el-button>
          <el-button size="small" type="danger" v-else link @click="handleStop(scope.row)">下架</el-button>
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
  <el-dialog v-model="editDialog.show" :title="editDialog.title" width="550px" :destroy-on-close="true">
    <Edit :value="editDialog.data" @close="closeEditDialog"></Edit>
  </el-dialog>
</template>

<script setup>
import { reactive, computed } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import Api from '@/api/admin/article'
import Edit from './edit.vue'
import axios from '@/utils/axios'
import { timeFormat } from '@/utils/index'
import { ElMessage, ElMessageBox } from 'element-plus'
const { ArticleStatusMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList(Api.list, {
  title: '',
  status: -1,
  startTime: '',
  endTime: ""
})
const updateTime = computed({
  get() {
    return [state.query.startTime, state.query.endTime];
  },
  set(val) {
    const times = val || []
    state.query.startTime = times[0]
    state.query.endTime = times[1]
  }
})

const editDialog = reactive({
  title: '',
  data: {},
  show: false
})
const closeEditDialog = (refresh) => {
  if (refresh) {
    queryList()
  }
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
    '下架后在小程序无法展示，且无法搜索到',
    '下架确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.id, 2)
}
const handleDelete = async (row) => {
  await ElMessageBox.confirm(
    '删除后在小程序无法展示，且无法搜索到;删除后无法恢复',
    '删除确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.id, 3)
}
const handleStatus = async (id, status = 1) => {
  await axios.post(Api.update, {
    id,
    status
  })
  const statusMap = {
    1: '上架',
    2: '下架',
    3: '删除'
  }
  ElMessage({
    type: 'success',
    message: `${statusMap[status]}成功`
  })
  queryList()
}

</script>

<style></style>