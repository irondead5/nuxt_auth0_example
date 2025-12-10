/* eslint-disable nuxt/nuxt-config-keys-order */
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image',
    '@auth0/auth0-nuxt',
    '@pinia/nuxt'
  ],

  devtools: {
    enabled: true
  },

  runtimeConfig: {
    auth0: {
      domain: '<AUTH0_DOMAIN>', // is overridden by NUXT_AUTH0_DOMAIN environment variable
      clientId: '<AUTH0_CLIENT_ID>', // is overridden by NUXT_AUTH0_CLIENT_ID environment variable
      clientSecret: '<AUTH0_CLIENT_SECRET>', // is overridden by NUXT_AUTH0_CLIENT_SECRET environment variable
      sessionSecret: '<SESSION_SECRET>', // is overridden by NUXT_AUTH0_SESSION_SECRET environment variable
      appBaseUrl: '<APP_BASE_URL>' // is overridden by NUXT_AUTH0_APP_BASE_URL environment variable
    },
    auth0Management: {
      clientId: '', // Se sobreescribe con NUXT_AUTH0_MANAGEMENT_CLIENT_ID
      clientSecret: '' // Se sobreescribe con NUXT_AUTH0_MANAGEMENT_CLIENT_SECRET
    }
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
  },

  compatibilityDate: '2024-07-11',

  nitro: {
    // moduleSideEffects: ['jose', 'openid-client'],
    // externals: {
    //   inline: [
    //     'jose',
    //     'openid-client',
    //     '@auth0/auth0-nuxt',
    //     '@auth0/auth0-server-js',
    //     '@auth0/auth0-auth-js'
    //   ]
    // },
    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true
    },
    storage: {
      files: {
        driver: 'fs',
        base: './uploads'
      }
    }
  },

  // build: {
  //   transpile: ['jose', 'openid-client']
  // },

  // hooks: {
  //   // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //   close: (nuxt) => {
  //     if (process.env.NODE_ENV === 'production') {
  //       console.log('⚡ [Hook] Iniciando trasplante de dependencias críticas...')

  //       const rootDir = process.cwd()
  //       const sourceEntities = join(rootDir, 'node_modules', 'entities')
  //       const destEntities = join(rootDir, '.output', 'server', 'node_modules', 'entities')

  //       try {
  //         if (!existsSync(sourceEntities)) {
  //           throw new Error('No se encontró entities en node_modules raíz. Asegúrate de hacer pnpm install primero.')
  //         }

  //         console.log(`🏥 [Hook] Reemplazando entities en: ${destEntities}`)

  //         if (existsSync(destEntities)) {
  //           rmSync(destEntities, { recursive: true, force: true })
  //         }
  //         cpSync(sourceEntities, destEntities, { recursive: true })

  //         console.log('✅ [Hook] Trasplante exitoso. Entities v4.5.0 inyectado en el servidor.')
  //       } catch (error) {
  //         console.error('❌ [Hook] Error fatal copiando archivos:', error)
  //       }
  //     }
  //   }
  // },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },
  image: {
    dir: 'assets/images'
  }
})
