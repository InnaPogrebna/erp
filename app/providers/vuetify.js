import '@mdi/font/css/materialdesignicons.css'
// import 'vuetify/styles'

import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { VDateInput, VMaskInput } from 'vuetify/labs/components'
import '../styles/vristo/settings.scss'

export default createVuetify({
    components: {
        ...components,
        VDateInput,
        VMaskInput,
    },
    directives,
    darkMode: 'class',
    theme: {
        defaultTheme: 'dark',
        themes: {
            dark: {
                colors: {
                    primary: '#3A6C3A',
                    surface: '#2B2B2B',
                    grey: '#484A54',
                    secondary: '#4867CB',
                    'box-form': '#1C1C1C',
                    'grey-light': '#3A6C3A',
                    'surface-bright': '#9F9F9F1A',
                    'surface-light': '#9F9F9F1A',
                    'surface-variant': '#424242',
                    'on-surface-variant': '#9F9F9F1A',
                },
            },
        },
    },
})
