import { reactive, ref } from "vue";
import axios from '@/utils/axios'
import configApi from '@/api/admin/shop'
export const options = ref([])
export const getOptions = async () => {
  const res = await axios.get(configApi.list, {
    rn: 10000,
    pn: 1,
    companyCate: -1,
    status: -1
  })
  options.value = res.list || []
}