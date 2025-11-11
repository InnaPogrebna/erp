import { createApp } from 'vue'
import { registerPlugins } from './providers'
import router from './config/router'
import App from '@layouts/App.vue'
import './styles/ckeditor.css'
import './styles/vristo/app.css'
import { appConfig } from './config/app-setting.js'
import '@api/base/axios.js'
import { initKeycloak } from '@app-providers/keycloak.js'

const app = createApp(App)

registerPlugins(app)
;(async () => {
    try {
        await appConfig.init()

        await initKeycloak()

        app.use(router).mount('#app')
    } catch (error) {
        console.error('❌ Failed to initialize app settings or Keycloak:', error)
    }
})()
