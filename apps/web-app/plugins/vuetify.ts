import { createVuetify } from 'vuetify'
import { md3 } from 'vuetify/blueprints'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

const lightTheme = {
  dark: false,
  colors: {
    background: '#F9FAFB',
    surface: '#FFFFFF',
    primary: '#1F6FEB',
    secondary: '#F59E0B',
    info: '#0EA5E9',
    success: '#16A34A',
    warning: '#F97316',
    error: '#DC2626',
    'on-background': '#0F172A',
    'on-surface': '#0F172A',
  },
}

export default defineNuxtPlugin(({ vueApp }) => {
  const vuetify = createVuetify({
    ssr: true,
    blueprint: md3,
    components,
    directives,
    defaults: {
      VBtn: { rounded: 'xl', class: 'text-none font-medium' },
      VSheet: { elevation: 1, rounded: 'lg' },
      VTextField: { variant: 'outlined', density: 'comfortable' },
    },
    display: {
      thresholds: { xs: 0, sm: 480, md: 768, lg: 1280, xl: 1536 },
      mobileBreakpoint: 'sm',
    },
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: { mdi },
    },
    theme: {
      defaultTheme: 'light',
      themes: { light: lightTheme },
      variations: {
        colors: ['primary', 'secondary', 'info', 'success', 'warning', 'error'],
        lighten: 3,
        darken: 3,
      },
    },
  })

  vueApp.use(vuetify)
})
