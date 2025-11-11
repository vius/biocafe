<template>
  <section class="page-container">
    <div class="header">
      <el-tabs v-model="state.query.resourceType" class="demo-tabs" @tab-change="queryList">
        <el-tab-pane label="合作品牌" :name="4"></el-tab-pane>
        <el-tab-pane label="合作高校" :name="3"></el-tab-pane>
      </el-tabs>
    </div>
    <section class="flex justify-end">
      <el-button type="primary" @click="queryList">搜索</el-button>
      <el-button type="primary" @click="addItem">新增合作方</el-button>
    </section>
    <el-table :data="state.list" ref="elTableRef" row-key="id">
      <el-table-column width="80" label="拖拽排序">
        <template #default="scope">
          <el-icon class="move-icon">
            <Rank />
          </el-icon>
        </template>
      </el-table-column>
      <el-table-column type="index" label="展示顺序" width="80" />
      <el-table-column prop="resourceTypeText" label="合作方类型" width="120" />
      <!-- <el-table-column prop="sort" label="展示顺序" /> -->
      <el-table-column prop="name" label="名称" min-width="150" />
      <el-table-column prop="pic" label="图片" width="120">
        <template #default="scope">
          <el-image v-if="scope.row.pic" :src="scope.row.pic" :preview-teleported="true"
            :preview-src-list="[scope.row.pic]"></el-image>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column prop="updateTime" label="最近修改时间" width="160" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="120">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">编辑</el-button>
          <el-button size="small" @click="handleRemove(scope.row)" link type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn"
        :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section> -->
  </section>
  <el-dialog v-model="editDialog.show" :title="editDialog.title" width="460px" :destroy-on-close="true">
    <Edit :value="editDialog.data" @close="closeEditDialog"></Edit>
  </el-dialog>
</template>

<script setup>
import { reactive } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import Api from '@/api/admin/resource'
import { timeFormat } from '@/utils/index'
import Edit from './edit.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import axios from '@/utils/axios'
import { useTableDrag } from '@/hooks/useTableDrag'

const { CooperationTypeMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList(Api.list, {
  resourceType: 4,
  type: 'shop'
})
const { elTableRef } = useTableDrag(state)

const editDialog = reactive({
  title: '新增',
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
  editDialog.title = '新增合作方'
}
const handleEdit = (row) => {
  editDialog.show = true
  editDialog.data = {
    ...row
  }
  editDialog.title = '编辑合作方'
}

const handleRemove = async (row) => {
  await ElMessageBox.confirm(
    `删除之后数据不在展示，是否确认删除？`,
    '删除确认',
    {
      type: 'warning',
    }
  )
  await axios.post(Api.del, {
    id: row.id
  })
  ElMessage({
    type: 'success',
    message: '删除成功!',
  })
  queryList()
}

</script>

<style lang="less" scoped>
.header {
  border: none;
}
</style>