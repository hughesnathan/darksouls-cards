import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import Card from 'primevue/card'

import 'primeicons/primeicons.css'

const app = createApp(App)

app.use(PrimeVue)

app.component('Card', Card)

app.mount('#app')
