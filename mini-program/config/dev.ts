import type { UserConfigExport } from "@tarojs/cli";
export default {
  logger: {
    quiet: false,
    stats: true
  },
  mini: {},
  h5: {
    devServer: {
      host: 'localhost',
      port: 10086,
      proxy: {
        '/gotea': {
          target: "http://dev.biocaftea.com",
          changeOrigin: true,
          secure: false
        }
      }
    },
    postcss: {
      pxtransform: {
        enable: true,
        config: {
        }
      },
    }
  }
} satisfies UserConfigExport<'webpack5'>
