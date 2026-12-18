import { defineConfig } from 'vite'
import { resolve } from 'path'
import { existsSync } from 'fs'

const directoryTrailingSlash = () => ({
  name: 'directory-trailing-slash',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [pathname, query] = (req.url || '/').split('?')
      if (pathname !== '/' && !pathname.endsWith('/') && !pathname.includes('.')) {
        const indexPath = resolve(__dirname, '.' + pathname, 'index.html')
        if (existsSync(indexPath)) {
          res.writeHead(301, { Location: pathname + '/' + (query ? '?' + query : '') })
          res.end()
          return
        }
      }
      next()
    })
  },
})

export default defineConfig({
  root: '.',
  publicDir: 'public',
  base: './',
  appType: 'mpa',
  plugins: [directoryTrailingSlash()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        survey: resolve(__dirname, 'survey/index.html'),
        partnerships: resolve(__dirname, 'partnerships/index.html'),
        gathering: resolve(__dirname, 'gathering/index.html'),
        grants: resolve(__dirname, 'grants/index.html'),
        grantsFulcrum: resolve(__dirname, 'grants/fulcrum/index.html'),
        grantsIndie: resolve(__dirname, 'grants/indie/index.html'),
        grantsIndieSurvey: resolve(__dirname, 'grants/indie/survey/index.html'),
        grantsIndieSupplies: resolve(__dirname, 'grants/indie/supplies/index.html'),
        grantsTranslation: resolve(__dirname, 'grants/translation/index.html'),
        grantsTranslationGrantees: resolve(__dirname, 'grants/translation/grantees/index.html'),
        grantsTranslationStoriesAliceAmitrano: resolve(__dirname, 'grants/translation/stories/alice-amitrano/index.html'),
        grantsTranslationStoriesDanielPenados: resolve(__dirname, 'grants/translation/stories/daniel-penados/index.html'),
        grantsTranslationStoriesParkerKotlarz: resolve(__dirname, 'grants/translation/stories/parker-kotlarz/index.html'),
        grantsTranslationStoriesSorourSarihi: resolve(__dirname, 'grants/translation/stories/sorour-sarihi/index.html'),
        grantsTranslationStoriesRaiannaFantin: resolve(__dirname, 'grants/translation/stories/raianna-fantin/index.html'),
        grantsTranslationStoriesQuinnMa: resolve(__dirname, 'grants/translation/stories/quinn-ma/index.html'),
        grantsTranslationStoriesMeghanBlairTurner: resolve(__dirname, 'grants/translation/stories/meghan-blair-turner/index.html'),
        grantsTranslationStoriesJulieDao: resolve(__dirname, 'grants/translation/stories/julie-dao/index.html'),
        grantsTranslationStoriesEricaOlsen: resolve(__dirname, 'grants/translation/stories/erica-olsen/index.html'),
        grantsTranslationStoriesVioletTu: resolve(__dirname, 'grants/translation/stories/violet-tu/index.html'),
        grantsTranslationStoriesRiccardoSirtori: resolve(__dirname, 'grants/translation/stories/riccardo-sirtori/index.html'),
        grantsTranslationStoriesPanagiotaApostolou: resolve(__dirname, 'grants/translation/stories/panagiota-apostolou/index.html'),
        grantsTranslationStoriesDeepPal: resolve(__dirname, 'grants/translation/stories/deep-pal/index.html'),
        grantsTranslationStoriesUpaharPoudel: resolve(__dirname, 'grants/translation/stories/upahar-poudel/index.html'),
        grantsTranslationStoriesSachinHareshBhagchandani: resolve(__dirname, 'grants/translation/stories/sachin-haresh-bhagchandani/index.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: true
  }
})
