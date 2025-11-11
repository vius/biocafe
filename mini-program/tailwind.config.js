/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        'primary': '#3F72FF',
        'primary-1': '#5C92FF',
        'primary-2': '#EBF5FF',
        'black-1': '#192234',
        'gary': '#737B8C',
        'gray-1': '#99A2B2',
        'gray-2': '#BDC1C9',
      },
    },
  },
  plugins: [
    require("tailwindcss-safe-area")
  ],
  content: ['./public/index.html', './src/**/*.{html,vue,js,ts,jsx,tsx}'],
  // 其他配置项 ...
  corePlugins: {
    // 小程序不需要 preflight，因为这主要是给 h5 的，如果你要同时开发多端，你应该使用 process.env.TARO_ENV 环境变量来控制它
    preflight: false,
  },
}

