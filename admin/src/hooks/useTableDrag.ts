import Sortable from 'sortablejs'
import { ref, onMounted, computed, nextTick } from 'vue'
import Api from '@/api/admin/resource'
import { id } from 'element-plus/es/locale'
import axios from '@/utils/axios'

export const useTableDrag = (state) => {
  const elTableRef = ref(null)

  const setSort = () => {
    const el = elTableRef?.value?.$el.querySelector('tbody')
    new Sortable(el, {
      animation: 180,
      ghostClass: 'sortable-ghost', //拖拽样式
      easing: 'cubic-bezier(1, 0, 0, 1)',
      handle: '.move-icon',
      onEnd: (e) => {
        const targetRow = state.list.splice(e.oldIndex, 1)
        state.list.splice(e.newIndex, 0, targetRow[0]);
        nextTick(() => {
          updateSort()
        })
      },
    })
  }
  const idList = computed(() => {
    return state.list.map(item => item.id)
  })
  const updateSort = async () => {
    await axios.post(Api.sort, {
      ids: idList.value,
      resourceType: state.query.resourceType
    })
  }
  onMounted(() => {
    nextTick(() => {
      setSort();
    })
  })
  return {
    elTableRef
  }
}