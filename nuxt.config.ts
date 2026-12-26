import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  pages: true,

  css: [
    '@fontsource/space-grotesk/latin-500.css',
    '@fontsource/space-grotesk/latin-700.css',
    '@fontsource/inter/latin-400.css',
    '@fontsource/inter/latin-500.css',
    '@fontsource/ibm-plex-mono/latin-400.css',
    '@fontsource/ibm-plex-mono/latin-500.css',
    '~/assets/css/tailwind/main.css',
    '~/assets/css/site/main.css'
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      script: [
        {
          // Hides the parts that animate in before the page is drawn, and shows them again if the scripts fail
          innerHTML: 'if(matchMedia("(prefers-reduced-motion: no-preference)").matches){var d=document.documentElement;d.classList.add("has-motion");setTimeout(function(){d.dataset.motion||d.classList.remove("has-motion")},5000)}',
          tagPosition: 'head'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' }
      ]
    }
  },

  devServer: {
    port: 3002
  },

  runtimeConfig: {
    public: {
      appENV: process.env.APP_ENV || 'local',
      siteURL: process.env.SITE_URL || ''
    }
  },

  components: [
    '~/components/partials',
    '~/components/widgets',
    '~/components/home',
    '~/components/product',
    '~/components/bag',
    '~/components/checkout'
  ],

  // Every page is built ahead of time, because the content never changes between visits
  nitro: {
    prerender: {
      crawlLinks: true,
      // Nothing on Home links straight to the checkout, so it is named here
      routes: ['/', '/checkout']
    }
  },

  vite: {
    plugins: [
      tailwindcss()
    ]
  }
})
