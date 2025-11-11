import { ref } from "vue";
import request from "@/utils/request";
export const useList = (url, query: any = {}) => {
	const isRefreshing = ref(false);
	const isLoadingMore = ref(false);
	const noMoreData = ref(false);
	const page = ref(1);
	const items: any = ref([]);
	const rn = 10;
	const handleRefresh = (refreshing = false) => {
		isRefreshing.value = refreshing;
		page.value = 1;
		getList();
	};

	const handleLoadMore = () => {
		if (noMoreData.value) return;

		isLoadingMore.value = true;
		page.value += 1;
		getList();
	};
	const getList = async () => {
		const res = await request({
			url,
			data: {
				...query,
				pn: page.value,
				rn,
			},
		}).finally(() => {
			setTimeout(() => {
				isRefreshing.value = false;
				isLoadingMore.value = false;
			}, 100);
		});
		if (page.value === 1) {
			items.value = res.list || [];
		} else {
			items.value = items.value.concat(res.list || []);
		}
		noMoreData.value = res.total ? page.value * rn >= res.total : false;
	};
	getList();
	return {
		items,
		handleRefresh,
		handleLoadMore,
		noMoreData,
		isRefreshing,
		isLoadingMore,
	};
};
