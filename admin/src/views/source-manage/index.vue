<template>
  <section class="page-container">
    <div class="header">
      <el-tabs v-model="state.query.resourceType" class="demo-tabs" @tab-change="queryList">
        <el-tab-pane label="新产品" :name="1"></el-tab-pane>
        <el-tab-pane label="热门产品" :name="2"></el-tab-pane>
      </el-tabs>
      <el-form inline class="base-form">
        <el-form-item label="商品名称">
          <el-input v-model="state.query.name" placeholder="请输入商品名称" clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="商品编码">
          <el-input v-model="state.query.rId" placeholder="请输入商品编码" clearable>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <section class="flex justify-end">
      <el-button type="primary" @click="addItem">新增资源位</el-button>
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
      <el-table-column prop="resourceTypeText" label="资源位类型" min-width="130" />
      <!-- <el-table-column prop="sort" label="资源位置编码" min-width="140" /> -->
      <el-table-column prop="name" label="商品名称" width="120" />
      <el-table-column prop="rId" label="商品编码" width="120" />
      <el-table-column prop="shopName" label="所属商家" />
      <el-table-column label="有效期" width="170">
        <template #default="scope">
          <p>{{ timeFormat(_, _, scope.row.startTime) }} 至 {{ timeFormat(_, _, scope.row.stopTime) }}</p>
        </template>
      </el-table-column>
      <el-table-column prop="updateTime" label="最近修改时间" width="170" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="80">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <!-- <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn"
        :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination> -->
    </section>
  </section>
  <el-dialog v-model="editDialog.show" :title="editDialog.title" width="550px" :destroy-on-close="true">
    <Edit :value="editDialog.data" @close="closeEditDialog"></Edit>
  </el-dialog>
</template>

<script setup>
import { reactive, ref } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import { useTableDrag } from '@/hooks/useTableDrag'
import Api from '@/api/admin/resource'
import { timeFormat } from '@/utils/index'
import Edit from './edit.vue'
const activeTab = ref(1)
const { SourceTypeMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList(Api.list, {
  resourceType: 1,
  name: '',
  rId: '',
  type: 'spu'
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
  editDialog.data = {
    type: 2
  }
  editDialog.title = '新增资源位'
}
const handleEdit = (row) => {
  editDialog.show = true
  editDialog.data = {
    ...row
  }
  editDialog.title = '编辑资源位'
}

</script>

<style></style>