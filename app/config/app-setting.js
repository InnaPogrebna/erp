import { $themeConfig } from '@shared-config/theme.config.js'
import { useUserStore } from '@entities-user/model/store'
import { setI18nLanguage } from '../providers/i18n.js'
import { changeAnimation } from '@shared/lib/utils/animationUtils.js'

export const appConfig = {
    async init() {
        const { useAppStore } = await import('@composables/useAppStore')
        const store = useAppStore()

        // Встановлення теми
        let val = localStorage.getItem('theme') || $themeConfig.theme
        store.toggleTheme(val)

        // Налаштування меню
        val = localStorage.getItem('menu') || $themeConfig.menu
        store.toggleMenu(val)

        // Налаштування макету
        val = localStorage.getItem('layout') || $themeConfig.layout
        store.toggleLayout(val)

        // Налаштування мови
        const userStore = useUserStore()
        await userStore.getUser().then(async () => {
            const userLocale = userStore.user?.locale || localStorage.getItem('i18n_locale') || $themeConfig.locale

            const item = store.languageList.find((lang) => lang.code === userLocale)
            if (item) {
                await this.toggleLanguage(item)
            }
        })

        // Налаштування RTL/LTR
        val = localStorage.getItem('rtlClass') || $themeConfig.rtlClass
        store.toggleRTL(val)

        // Налаштування анімації
        val = localStorage.getItem('animation') || $themeConfig.animation
        store.toggleAnimation(val)

        // Налаштування навбару
        val = localStorage.getItem('navbar') || $themeConfig.navbar
        store.toggleNavbar(val)

        // Напівтемний режим
        val = localStorage.getItem('semidark') === 'true' ? true : $themeConfig.semidark
        store.toggleSemidark(val)

        // Action Row Setup
        val = localStorage.getItem('actionsRow') || $themeConfig.actionsRow
        store.toggleActionsRow(val)
    },

    async toggleLanguage(item) {
        const { useAppStore } = await import('@composables/useAppStore')
        const store = useAppStore()

        let lang =
            item ||
            store.languageList.find((lang) => lang.code === (store.locale || localStorage.getItem('i18n_locale')))

        if (!lang) {
            lang = store.languageList.find((lang) => lang.code === 'de')
        }

        await store.toggleLocale(lang.code)

        if (window.i18n) {
            setI18nLanguage(window.i18n, lang.code)
        }

        return lang
    },

    async changeAnimation(type = 'add') {
        const { useAppStore } = await import('@composables/useAppStore')
        const store = useAppStore()
        changeAnimation(store.animation, type)
    },
}
