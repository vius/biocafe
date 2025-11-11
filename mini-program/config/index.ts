import NutUIResolver from '@nutui/auto-import-resolver'
import { defineConfig, type UserConfigExport } from '@tarojs/cli'
import TsconfigPathsPlugin from 'tsconfig-paths-webpack-plugin'
import Components from 'unplugin-vue-components/webpack'
import devConfig from './dev'
import prodConfig from './prod'
import path from 'path'
const { UnifiedWebpackPluginV5 } = require('weapp-tailwindcss/webpack')
import AutoImport from 'unplugin-auto-import/webpack'
console.log('AutoImport', AutoImport)
// https://taro-docs.jd.com/docs/next/config#defineconfig-辅助函数
export default defineConfig<'webpack5'>(async (merge, { command, mode }) => {
  const baseConfig: UserConfigExport<'webpack5'> = {
    projectName: 'nut-demo',
    date: '2024-9-23',
    alias: {
      '@/components': path.resolve(__dirname, '..', 'src/components'),
      '@/utils': path.resolve(__dirname, '..', 'src/utils'),
      '@/images': path.resolve(__dirname, '..', 'src/images'),
      '@/hooks': path.resolve(__dirname, '..', 'src/hooks'),
    },
    designWidth(input) {
      // 配置 NutUI 375 尺寸
      // 全局使用 Taro 默认的 750 尺寸
      return 375
    },
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      375: 2,
      828: 1.81 / 2
    },
    sourceRoot: 'src',
    outputRoot: `dist/${process.env.TARO_ENV}`,
    plugins: ['@tarojs/plugin-html', '@taro-hooks/plugin-vue',
      [
        '@taro-hooks/plugin-auto-import',
        {
          include: [
            /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
            /\.vue$/,
            /\.vue\?vue/, // .vue
          ],
          imports: [
            'vue',
            {
              '@tarojs/taro': [
                'showToast',
                'setClipboardData',
                'setStorageSync',
                'getStorageSync',
                'navigateTo',
                'useReachBottom',
                'setNavigationBarTitle',
                'setTabBarBadge',
                'removeTabBarBadge',
                'navigateBack',
                'useRouter'
              ]
            }
          ]
        }
      ]
    ],
    defineConstants: {
    },
    copy: {
      patterns: [
      ],
      options: {
      }
    },
    framework: 'vue3',
    compiler: {
      type: 'webpack5',
      prebundle: {
        // exclude: ['@nutui/nutui-taro', '@nutui/icons-vue-taro'],
        enable: false,
        force: true,
      }
    },
    cache: {
      enable: false // Webpack 持久化缓存配置，建议开启。默认配置请参考：https://docs.taro.zone/docs/config-detail#cache
    },
    mini: {
      postcss: {
        pxtransform: {
          enable: true,
          config: {
            baseFontSize: 8,
          }
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        },
        htmltransform: {
          enable: true,
          // 设置成 false 表示 不去除 * 相关的选择器区块
          // 假如开启这个配置，它会把 tailwindcss 整个 css var 的区域块直接去除掉
          config: {
            removeCursorStyle: false,
          },
        },
        optimizeMainPackage: {
          enable: true,
        },
      },
      miniCssExtractPluginOption: {
        ignoreOrder: true
      },
      webpackChain(chain) {
        chain.resolve.plugin('tsconfig-paths').use(TsconfigPathsPlugin)
        chain.plugin('unplugin-vue-components').use(Components({
          resolvers: [NutUIResolver({ taro: true })]
        }))
        chain.merge({
          plugin: {
            install: {
              plugin: UnifiedWebpackPluginV5,
              args: [{
                appType: 'taro'
              }]
            }
          }
        })
      }
    },
    h5: {
      publicPath: '/',
      staticDirectory: 'static',
      output: {
        filename: 'js/[name].[hash:8].js',
        chunkFilename: 'js/[name].[chunkhash:8].js'
      },
      miniCssExtractPluginOption: {
        ignoreOrder: true,
        filename: 'css/[name].[hash].css',
        chunkFilename: 'css/[name].[chunkhash].css'
      },
      postcss: {
        autoprefixer: {
          enable: true,
          config: {
          }
        },
        pxtransform: {
          enable: true,
          config: {
            baseFontSize: 16,
            minRootSize: 16
          }
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
      webpackChain(chain) {
        chain.resolve.plugin('tsconfig-paths').use(TsconfigPathsPlugin)
        chain.plugin('unplugin-vue-components').use(Components({
          resolvers: [NutUIResolver({ taro: true })]
        }))
      }
    }
  }
  if (process.env.NODE_ENV === 'development') {
    // 本地开发构建配置（不混淆压缩）
    return merge({}, baseConfig, devConfig)
  }
  // 生产构建配置（默认开启压缩混淆等）
  return merge({}, baseConfig, prodConfig)
})
