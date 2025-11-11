import { reactive } from 'vue'
import { Router } from "vue-router"

type Operation = {
  text: string,
  type: string,
  clickHandler: Function,
  confirmText?: string,
  show: boolean
}
export const useOperation = (router: Router, refresh: Function, editDialogState: any) => {
  const getOperationButtons = () => {
    return operationButtons.filter(button => button.show)
  }
  const dialog = reactive({
    show: false,
    value: undefined
  })
  const operationButtons: Array<Operation> = [{
    text: '编辑',
    type: 'primary',
    show: true,
    clickHandler: async (row: any) => {
      editDialogState.show = true
      editDialogState.data = row
    },
  }, {
    text: '删除',
    type: 'danger',
    show: true,
    clickHandler: async (row: any) => {
      ElMessageBox.confirm(
        `确认删除业务单元${row.displayName}`,
        '删除确认提示',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning',
        }
      )
        .then(async () => {
          await $http.delAppGroup({
            id: row.id
          })
          refresh()
        })
        .catch(() => {
        })
    },
  }]

  const width = 100

  return {
    width,
    getOperationButtons,
    dialog
  }
}