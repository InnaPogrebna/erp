import Vue3Toastify, { type ToastContainerOptions } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

export function createToastify() {
    return [
        Vue3Toastify,
        {
            theme: 'dark',
        } as ToastContainerOptions,
    ]
}
