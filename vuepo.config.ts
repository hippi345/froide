import { defineConfig } from '@krmax44/vuepo/config'

export default defineConfig({
  locales: ['en', 'de'],
  defaultLocale: 'en',
  outputDir: './frontend/locale',
  globPattern: './frontend/**/*.{js,ts,vue}'
})
