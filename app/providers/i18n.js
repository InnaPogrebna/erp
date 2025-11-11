import { nextTick } from 'vue'
import { createI18n as createI18nInstance } from 'vue-i18n'
import { useLocale } from '@composables/useLocale'

function enhanceComposerReactivity(composer) {
    if (!composer || composer.__localeReactivePatched) {
        return
    }

    const originalT = composer.t.bind(composer)

    composer.t = (...args) => {
        const locale = composer.locale

        if (locale && typeof locale === 'object' && 'value' in locale) {
            void locale.value
        }

        return originalT(...args)
    }

    composer.__localeReactivePatched = true
}

const { getTranslations } = useLocale()
export const SUPPORT_LOCALES = ['en', 'de', 'ru']

export function createI18n() {
    const locale = localStorage.getItem('i18n_locale')
    const { getFromStorage, dropTranslations, getLastUpdateTime } = useLocale()

    const i18n = setupI18n({
        locale,
        fallbackLocale: 'de',
        legacy: false,
        messages: {
            ru: getFromStorage('ru'),
            de: getFromStorage('de'),
            en: getFromStorage('en'),
        },
    })

    getLastUpdateTime('translations_last_update').then((res) => {
        const lastLocalUpdate = localStorage.getItem('translations_last_update')

        if (new Date(lastLocalUpdate) < new Date(res)) {
            dropTranslations()
        }

        loadLocaleMessages(i18n, locale)
    })

    return i18n
}

export function setupI18n(options = { locale: 'en' }) {
    const i18n = createI18nInstance(options)
    setI18nLanguage(i18n, options.locale)
    enhanceComposerReactivity(i18n.global)
    window.i18n = i18n
    return i18n
}

export function setI18nLanguage(i18n, locale) {
    if (i18n.mode === 'legacy') {
        i18n.global.locale = locale
    } else {
        i18n.global.locale.value = locale
    }

    loadLocaleMessages(i18n, locale)

    /**
     * NOTE:
     * If you need to specify the language setting for headers, such as the `fetch` API, set it here.
     * The following is an example for axios.
     *
     * axios.defaults.headers.common['Accept-Language'] = locale
     */
    document.querySelector('html').setAttribute('lang', locale)
}

export async function loadLocaleMessages(i18n, locale) {
    // load locale messages with dynamic import
    const messages = await getTranslations(locale, true)

    // set locale and locale message
    i18n.global.setLocaleMessage(locale, messages)

    return nextTick()
}
