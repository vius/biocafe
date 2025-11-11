import { ref } from "vue";
import { getRoomEnums } from "@/api/admin/room";

export const options: any = ref([]);
export const getOptions = async (name: string) => {
	const res = await getRoomEnums();
	options.value = Object.assign(options.value, res);
};
