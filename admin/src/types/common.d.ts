export interface ListParams {
	page?: number;
	pageSize?: number;
	[key: string]: unknown;
}

export interface ListResponse<T> {
	total: number;
	list: T[];
}
