import vue from "@vitejs/plugin-vue";
import autoprefixer from "autoprefixer";
import path from "node:path";
import tailwindcss from "tailwindcss";
import ElementPlus from "unplugin-element-plus/vite"; // 不加这个配置，ElMessage出不来
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";
import Components from "unplugin-vue-components/vite";
import { defineConfig } from "vite";
import { VueMcp } from "vite-plugin-vue-mcp";
// https://vitejs.dev/config/
export default ({ mode }) =>
  defineConfig({
    plugins: [
      VueMcp(),
      vue(),
      // 按需引入，主题色的配置，需要加上 importStyle: 'sass'
      Components({
        resolvers: [
          ElementPlusResolver({
            importStyle: "css",
          }),
        ],
      }),
      ElementPlus(),
    ],
    resolve: {
      alias: {
        "~": path.resolve(__dirname, "./"),
        "@": path.resolve(__dirname, "src"),
      },
    },
    base: "./",
    server: {
      port: 8080,
      proxy: {
        // '/gotea/admin': {
        //   target: 'https://apifoxmock.com/m1/5317676-4987851-default',
        //   changeOrigin: true,
        // },
        "/gotea": {
          target: "http://dev.biocaftea.com",
          changeOrigin: true,
        },
      },
    },
    css: {
      preprocessorOptions: {
        // 覆盖掉element-plus包中的主题变量文件
        scss: {
          additionalData: `@use "@/styles/element/index.scss" as *;`,
        },
      },
      postcss: {
        plugins: [tailwindcss(), autoprefixer()],
      },
    },
  });
