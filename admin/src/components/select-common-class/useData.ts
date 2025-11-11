import { reactive, ref } from "vue";
import axios from "@/utils/axios";
import configApi from "@/api/config";
export const options = ref([]);
export const getOptions = async (name: string) => {
	const res = await axios.get(configApi.list, {
		name,
	});
	options.value = res.list || [];
};
