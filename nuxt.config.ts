// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    //compatibilityDate: '2025-07-15',
    compatibilityDate: "2024-04-03",
    imports: {autoImport: false},
    devtools: {enabled: true},

    routeRules: {
        "/rendering-modes/client-side-only-page": {ssr: false},
        "/rendering-modes/pre-rendered-page": {prerender: true},
        "/rendering-modes/swr-cached-page": {swr: true},
        "/rendering-modes/swr-1h-cached-page": {swr: 3600},
        "/rendering-modes/isr-cached-page": {isr: true},
        "/rendering-modes/isr-1h-cached-page": {isr: 3600},
    },
})