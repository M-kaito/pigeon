export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['vuetify/styles', '@mdi/font/css/materialdesignicons.min.css'],
  build: { transpile: ['vuetify'] },
  alias: {
    '@shared': '../../packages/shared/src',
    '@layout-engine': '../../packages/shared/src/layout-engine',
  },
})
