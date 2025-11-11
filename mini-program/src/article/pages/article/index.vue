<template>
  <div class="page-container px-2.5 py-4">
    <template v-if="tag">
      <section>{{ tag }}的搜索结果</section>
    </template>
    <template v-else>
      <nut-searchbar v-model="query.keyword" placeholder="搜索文章名称、描述、关键字搜索" @search="queryList">
        <template #leftin>
          <Search />
        </template>
      </nut-searchbar>
      <section class="flex flex-nowrap overflow-auto items-center">
        <span class="flex-shrink-0 px-2 text-xs" @click="selectAll">重置</span>
        <nut-menu class="bg-transparent mt-4 class-menu" active-color="#4AC4D0" :class="getSelectedMenuIndex()">
          <nut-menu-item v-for="(item, index) in cates" :key="item.id" ref="refs" @open="openMenuItem(item.id, index)"
            @close="closeMenuItem()" :title="getSelectText(item)">
          </nut-menu-item>
        </nut-menu>
      </section>
    </template>
    <div class="list" v-if="list.length">
      <ListItem v-for="(item, index) in list" :key="item.id" :value="item" @click="gotoArticleDetailPage(item.url)">
      </ListItem>
      <p v-if="reachBottom" class="w-full text-center text-gray-400 py-2">{{ hasNextPage ? '正在努力加载' : '已经到底了' }}</p>
    </div>
    <nut-empty v-else description="暂无数据"></nut-empty>
    <SelectMultipleArticleClass v-if="menuId" :id="menuId" :overlay="false" :zIndex="50000" @close="closeSelectPopup"
      :value="getMenuIdClassList()" />
  </div>
</template>

<script setup>
import ListItem from "./list-item.vue";
import { ref, reactive } from "vue";
import { Search } from "@nutui/icons-vue-taro";
import { gotoArticleDetailPage } from "@/hooks/navigate";
import request from "@/utils/request";
import { useRouter } from "@tarojs/taro";
import SelectMultipleArticleClass from "@/components/select-multiple-article-class/index.vue";
import { useReachBottom } from "@tarojs/taro";

const { params = {} } = useRouter();
const reachBottom = ref(false);
useReachBottom(() => {
	reachBottom.value = true;
	if (hasNextPage.value) {
		query.pn += 1;
		getList();
	}
});
const list = ref([]);
const query = reactive({
	pn: 1,
	rn: 10,
	keyword: "",
});
const tag = params.tag;
const classIdMap = ref(new Map());
const hasMenu = (id) => {
	return classIdMap.value.has(id);
};
const getSelectedMenuIndex = () => {
	const map = classIdMap.value;
	const res = [];
	map.forEach((value, id) => {
		const index = cates.value.findIndex((item) => item.id === id);
		res.push(`selected-menu-${index + 1}`);
	});
	return res.join(" ");
};
const getSelectText = (item) => {
	const { id, value } = item;
	if (hasMenu(id)) {
		const classList = classIdMap.value.get(id);
		const length = classList.length;
		if (length === 0) {
			return value;
		}
		if (length > 1) {
			return "选择多个";
		}
		const target = classList[0];
		return target.value;
	}
	return value;
};
const selectAll = () => {
	classIdMap.value = new Map();
	queryList();
};

const cates = ref([]);
const menuId = ref(0);
const refs = ref([]);
const openIndex = ref();
const getMenuIdClassList = () => {
	const map = classIdMap.value;
	const res = map.get(menuId.value) || [];
	return res;
};
const closeSelectPopup = (data) => {
	refs.value?.[openIndex.value].toggle();
	if (data) {
		const map = classIdMap.value;
		if (data.length) {
			map.set(menuId.value, data);
		} else {
			map.delete(menuId.value);
		}
		classIdMap.value = map;
		console.log("classIdMap", classIdMap.value);
	}
	menuId.value = 0;
	queryList();
};
const openMenuItem = (id, index) => {
	menuId.value = id;
	openIndex.value = index;
};
const closeMenuItem = () => {
	menuId.value = 0;
};
const getData = () => {
	request({
		url: "getBaseInfoList",
		data: {
			name: "ArticleCate",
		},
	})
		.then((res) => {
			const list = res.list || [];
			cates.value = list
				.filter((item) => item.children?.length)
				.map((item) => {
					return {
						...item,
						children: item.children.map((sub) => {
							return {
								text: sub.value,
								value: sub.id,
							};
						}),
					};
				});
		})
		.catch((err) => console.log("Oh, error", err));
};
getData();
const hasNextPage = ref(true);
const getList = async () => {
	const data = {
		pn: query.pn,
		rn: query.rn,
	};
	if (tag) {
		data.keyword = tag;
	} else {
		data.cates = [];
		classIdMap.value.forEach((item) => {
			item.forEach((value) => {
				data.cates.push(value.id);
			});
		});
		data.keyword = query.keyword;
	}
	const res = await request({
		url: "getarticlelist",
		data,
	});
	if (query.pn === 1) {
		list.value = res.list || [];
	} else {
		list.value = list.value.concat(res.list || []);
	}
	hasNextPage.value = res.total ? query.pn * 10 < res.total : false;
};
const queryList = () => {
	query.pn = 1;
	getList();
};
queryList();
</script>

<style lang="less">
page {}

.page-container {
  .nut-searchbar {
    background-color: transparent;
    padding: 0;

    .nut-searchbar__search-input {
      background-color: white;
      border-radius: 10px;
    }
  }

  .class-menu {
    margin: 0;

    .nut-menu-item__content {
      padding: 0;
    }

    .nut-menu__bar {
      background-color: transparent;
      box-shadow: none;

      .nut-menu__item {
        margin: 0 5px;
        flex-shrink: 0;
        flex: auto;

        .nut-menu__title-text {
          font-weight: 400;
        }

        .nut-icon {
          font-size: 12px;
        }
      }
    }

    .nut-popup {
      border-bottom-left-radius: 12px;
      border-bottom-right-radius: 12px;

      .nut-menu-item__option {
        justify-content: center;

        .nut-menu-item__span {
          position: absolute;
          left: 24px;
        }
      }
    }
  }

  .selected-menu-1 .nut-menu__bar {
    .nut-menu__item:nth-child(1) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-2 .nut-menu__bar {
    .nut-menu__item:nth-child(2) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-3 .nut-menu__bar {
    .nut-menu__item:nth-child(3) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-4 .nut-menu__bar {
    .nut-menu__item:nth-child(4) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-5 .nut-menu__bar {
    .nut-menu__item:nth-child(5) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-6 .nut-menu__bar {
    .nut-menu__item:nth-child(6) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-7 .nut-menu__bar {
    .nut-menu__item:nth-child(7) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-8 .nut-menu__bar {
    .nut-menu__item:nth-child(8) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-9 .nut-menu__bar {
    .nut-menu__item:nth-child(9) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-10 .nut-menu__bar {
    .nut-menu__item:nth-child(10) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-11 .nut-menu__bar {
    .nut-menu__item:nth-child(11) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-12 .nut-menu__bar {
    .nut-menu__item:nth-child(12) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-13 .nut-menu__bar {
    .nut-menu__item:nth-child(13) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-14 .nut-menu__bar {
    .nut-menu__item:nth-child(14) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-15 .nut-menu__bar {
    .nut-menu__item:nth-child(15) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-16 .nut-menu__bar {
    .nut-menu__item:nth-child(16) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-17 .nut-menu__bar {
    .nut-menu__item:nth-child(17) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-18 .nut-menu__bar {
    .nut-menu__item:nth-child(18) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-19 .nut-menu__bar {
    .nut-menu__item:nth-child(19) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-20 .nut-menu__bar {
    .nut-menu__item:nth-child(20) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-21 .nut-menu__bar {
    .nut-menu__item:nth-child(21) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-22 .nut-menu__bar {
    .nut-menu__item:nth-child(22) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-23 .nut-menu__bar {
    .nut-menu__item:nth-child(23) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-24 .nut-menu__bar {
    .nut-menu__item:nth-child(24) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-25 .nut-menu__bar {
    .nut-menu__item:nth-child(25) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-26 .nut-menu__bar {
    .nut-menu__item:nth-child(26) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-27 .nut-menu__bar {
    .nut-menu__item:nth-child(27) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-28 .nut-menu__bar {
    .nut-menu__item:nth-child(28) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-29 .nut-menu__bar {
    .nut-menu__item:nth-child(29) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }

  .selected-menu-30 .nut-menu__bar {
    .nut-menu__item:nth-child(30) {
      .nut-menu__title {
        color: var(--theme-color) !important;
      }
    }
  }
}
</style>