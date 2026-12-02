import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { session } from './auth/session'
import './styles/main.css'

async function start() {
  // If a refresh token survived in sessionStorage (page reload), get a new access token first
  // so the router guard knows whether we are logged in.
  await session.restore()
  createApp(App).use(router).mount('#app')
}

void start()
