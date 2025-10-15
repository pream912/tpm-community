import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/default/Default.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/Home.vue'),
      },
      {
        path: 'audio',
        name: 'Audio',
        component: () => import('@/views/Audio.vue'),
      },
      {
        path: 'news',
        name: 'News',
        component: () => import('@/views/News.vue'),
      },
      {
        path: 'churches',
        name: 'Churches',
        component: () => import('@/views/Churches.vue'),
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/Profile.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router