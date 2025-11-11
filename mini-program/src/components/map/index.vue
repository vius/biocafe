<template>
  <div class="full-screen-map-container">
    <map
      id="spacemap"
      class="full-screen-map"
      :latitude="latitude"
      :longitude="longitude"
      :markers="markers"
      :scale="scale"
      :show-location="true"
      :enable-zoom="true"
      :enable-scroll="true"
    ></map>

    <div class="navigation-buttons flex justify-between items-center">
      <div class="text-red-500 text-base" @click="closeFullScreenMap">退出</div>
      <button class="nav-button max-w-32 flex-1" @click="navigateToLocation">
        导航前往
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from "vue";
import Taro from "@tarojs/taro";
import NavigationIcon from "@/images/navigation.png";

const props = defineProps({
  latitude: {
    type: Number,
    default: 0,
  },
  longitude: {
    type: Number,
    default: 0,
  },
  address: {
    type: String,
    default: "",
  },
});

const emits = defineEmits(["navigate"]);

const latitude = ref(props.latitude); // 纬度
const longitude = ref(props.longitude); // 经度
const address = ref(props.address); // 位置名称
const scale = ref(16); // 缩放级别，3-20
const markers = ref([
  {
    id: 1,
    latitude: props.latitude,
    longitude: props.longitude,
    width: 20,
    height: 20,
    callout: {
      content: props.address,
      color: "#000",
      fontSize: 10,
      borderRadius: 10,
      bgColor: "#fff",
      padding: 10,
      display: "ALWAYS",
    },
  },
]);

// 关闭全屏地图
const closeFullScreenMap = () => {
  emits("close");
};
// 导航到位置
const navigateToLocation = () => {
  const mapContext = Taro.createMapContext("spacemap");
  mapContext.openMapApp({
    latitude: latitude.value,
    longitude: longitude.value,
    destination: address.value,
    success() {
      console.log("success");
    },
    fail(e) {
      console.log("fail", e);
    },
  });
};
</script>

<style lang="less">
.map-container {
  width: 100%;
  position: relative;
}

.full-screen-map-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #fff;
}

.full-screen-map {
  flex: 1;
  width: 100%;
  height: calc(100% - 130px);
}

.navigation-buttons {
  padding: 12px 24px;
  background-color: #fff;
  border-top: 1px solid #f0f0f0;
  padding-bottom: max(16px, env(safe-area-inset-bottom));

  .nav-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 45%;
    height: 44px;
    background-color: #5c92ff;
    color: white;
    font-size: 16px;
    border-radius: 8px;
    border: none;
    margin: 0;

    .button-icon {
      width: 20px;
      height: 20px;
      margin-right: 8px;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
