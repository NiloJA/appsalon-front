import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/main.css'
import { plugin, defaultConfig } from '@formkit/vue'
import config from '../formkit.config.ts'

import App from './App.vue'
import router from './router'
import { useToast } from 'vue-toast-notification'

import "vue-toast-notification/dist/theme-sugar.css"

const $toast = useToast({
    duration: 5000,
    position: 'top-right'
})

const app = createApp(App)

app.provide('toast', $toast)

app.use(createPinia())
app.use(plugin, defaultConfig(config))
app.use(router)

app.mount('#app')


