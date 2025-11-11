<template>
  <section class="page-container">
    <section class="flex justify-between">
      <el-button type="primary" @click="collapseAll">收起全部</el-button> <!-- 添加一个按钮来折叠所有行 -->
      <el-button type="primary" @click="addFirstClass">新建一级分类</el-button> <!-- 添加一个按钮来折叠所有行 -->
    </section>
    <el-table ref="tableRef" :data="state.list" row-key="id" :stripe="true" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
      <el-table-column prop="value" label="分类名称"></el-table-column>
      <el-table-column prop="statusText" label="状态">
        <template #default="scope">
          <span>{{ scope.row.status === 1 ? '启用' : '停用' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button size="small" type="primary" link @click="handleEdit(scope.row)">编辑</el-button>
          <el-button size="small" type="primary" link @click="addChild(scope.row.id)" v-if="!isLastLevelNode(state.list, scope.row.id)">添加下级</el-button>
          <el-button size="small" type="primary" v-if="scope.row.status === 2" link @click="handleStatus(scope.row.id, 1)">启用</el-button>
          <el-button size="small" type="danger" v-else link @click="handleStop(scope.row)">停用</el-button>
        </template>
      </el-table-column>
    </el-table>
  </section>
  <el-dialog v-model="editDialog.show" :title="editDialog.title" width="550px" :destroy-on-close="true">
    <Edit :value="editDialog.data" @close="closeEditDialog"></Edit>
  </el-dialog>
</template>


<script setup>
import { reactive, ref } from 'vue'
import { useList } from './hooks/useList';
import ConfigApi from '@/api/admin/config'

import Edit from './edit.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from '@/utils/axios'
import { isLastLevelNode } from '@/utils'
const { queryList, state } = useList(ConfigApi.list, {})
const editDialog = reactive({
  title: '',
  data: {},
  show: false
})
const tableRef = ref(null);
// 一键折叠功能
const collapseAll = () => {
  state.list.forEach((row) => {
    tableRef.value.toggleRowExpansion(row, false); // 折叠每一行
  });
};
const addFirstClass = () => {
  editDialog.show = true
  editDialog.data = {}
  editDialog.title = '新建'
}
const addChild = (id) => {
  addFirstClass()
  editDialog.data.pId = id
}
const closeEditDialog = () => {
  queryList()
  editDialog.show = false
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
    `<section class='content'>
      <p><span>1.</span> 一级分类下存在二级分类时停用，将停用一级＋二级分类</p>
      <p><span>2.</span> 停用之后，文章将无法被分类检索</p>
      <p><span>3.</span> 停用之后小程序不展示</p>
      </section>`,
    '停用确认',
    {
      type: 'warning',
      dangerouslyUseHTMLString: true,
      customClass: 'stop-article-message-box'
    }
  )
  await handleStatus(row.id, 2)
}
const handleStatus = async (id, status = 1) => {
  await axios.post(ConfigApi.updatestatussubconfig, {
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
<style lang="less">
.stop-article-message-box {
  width: 450px;
  max-width: 500px;
}
</style>
