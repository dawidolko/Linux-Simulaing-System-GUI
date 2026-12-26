/* mount: Waiting one frame lets the HTML in the first response paint before the application replaces it. A tab
   opened in the background has no frames, so it mounts at once. */
import Vue from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify';
import "@/assets/tailwind.css"
import VueAxios from 'vue-axios'
import axios from 'axios'
import {request} from "./network/request"
import VueRouter from 'vue-router'
import router from './router'
import store from './store'
import VueWechatTitle from 'vue-wechat-title'
import cookies from './plugins/cookies'
import utils from './plugins/utils'



Vue.config.productionTip = false
Vue.use(VueAxios, axios)
Vue.prototype.$axios = request
Vue.use(VueRouter)
Vue.use(VueWechatTitle)
Vue.use(cookies)
Vue.use(utils)



const mount = () => new Vue({
  vuetify,
  router,
  store,
  render: h => h(App)
}).$mount('#app')

if (document.hidden) mount()
else requestAnimationFrame(() => setTimeout(mount))
