import Popper from 'vue3-popper'
import { createI18n } from './i18n'
import { createPinia } from 'pinia'
import { createToastify } from './toastify'
import axios from 'axios'
import vuetify from './vuetify'
import { vMaska } from 'maska/vue'
import VueDraggableResizable from 'vue-draggable-resizable'
import { setupConfirmDialog } from '@composables/useConfirm'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

window.axios = axios
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'

export function registerPlugins(app) {
    const i18n = createI18n()
    const pinia = createPinia()
    const toastify = createToastify()

    app.directive('maska', vMaska)
    app.component('VueDraggableResizable', VueDraggableResizable)
    app.component('Popper', Popper)

    setupConfirmDialog(app)

    app.use(PrimeVue, {
        theme: {
            preset: Aura,
        },
    })
    app.use(vuetify)
        .use(pinia)
        .use(i18n)
        .use(...toastify)
}
