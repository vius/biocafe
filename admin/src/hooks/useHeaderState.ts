import { onMounted, reactive } from 'vue'

const state = reactive({
  name: '',
  hasBack: false, // 是否展示返回icon
})

const updateHasBack = (back = false) => {
  state.hasBack = back
}

const updatePageName = (name: string) => {
  state.name = name
}

export const useHeaderState = () => {
  return {
    state,
    updateHasBack,
    updatePageName
  }
}