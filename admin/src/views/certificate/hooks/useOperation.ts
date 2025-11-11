import axios from '@/utils/axios'
import certificateApi from '@/api/admin/certificate'
import { ElMessageBox, ElMessage } from 'element-plus'

type Operation = {
    text: string,
    type: string,
    clickHandler: Function,
    confirmText?: string,
    show: boolean | Function
}

export const useOperation = (refresh: Function, addDialog: any) => {
    const getOperationButtons = (row: any) => {
        return operationButtons.filter((button: any) => {
            return button.show === true || (typeof button.show === 'function' && button.show(row))
        })
    }

    const operationButtons: Array<Operation> = [{
        text: '编辑',
        type: 'primary',
        show: true,
        clickHandler: async (row: any) => {
            addDialog.show = true
            addDialog.data = {
                ...row
            }
        },
    }, {
        text: '生效',
        type: 'primary',
        show: (row: any) => {
            return row.status !== 1
        },
        clickHandler: async (row: any) => {
            await updateStatus(row.id, 1)
            refresh()
        },
    }, {
        text: '失效',
        type: 'warning',
        show: (row: any) => {
            return row.status === 1
        },
        clickHandler: async (row: any) => {
            await updateStatus(row.id, 2)
            refresh()
        },
    }, {
        text: '删除',
        type: 'danger',
        show: true,
        clickHandler: async (row: any) => {
            ElMessageBox.confirm(
                `确认删除证书编号为${row.certificateNumber}的证书？`,
                '删除确认提示',
                {
                    confirmButtonText: '确认',
                    cancelButtonText: '取消',
                    type: 'warning',
                }
            )
                .then(async () => {
                    await del(row.id)
                    refresh()
                })
                .catch(() => {
                })
        },
    }]

    const updateStatus = async (id: number, status: number) => {
        try {
            await axios.post(certificateApi.updateStatus, { id, status })
            ElMessage.success('操作成功')
        } catch (error) {
            ElMessage.error('操作失败')
            throw error
        }
    }

    const del = async (id: number) => {
        try {
            await axios.post(certificateApi.delete, { id })
            ElMessage.success('删除成功')
        } catch (error) {
            ElMessage.error('删除失败')
            throw error
        }
    }

    const width = 140

    return {
        width,
        getOperationButtons,
    }
}