import { createRouter, createWebHistory } from 'vue-router'
import { createClient } from '@supabase/supabase-js';
import axios from 'axios';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
      {
        path: 'store',
        name: 'Store',
        component: () => import('@/pages/Store.vue'),
      },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Auth/Login.vue'),
  },
  {
    path: '/admin',
    component: () => import('@/layouts/admin/Admin.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('../views/Admin/Dashboard/Dashboard.vue'),
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: () => import('../views/Admin/Users/Users.vue'),
      },
      {
        path: 'songs',
        name: 'AdminSongs',
        component: () => import('../views/Admin/Songs/Songs.vue'),
      },
      {
        path: 'categories',
        name: 'AdminCategories',
        component: () => import('../views/Admin/Categories/Categories.vue'),
      },
      {
        path: 'subcategories',
        name: 'AdminSubcategories',
        component: () => import('../views/Admin/Subcategories/Subcategories.vue'),
      },
      {
        path: 'subscription-plans',
        name: 'AdminSubscriptionPlans',
        component: () => import('../views/Admin/SubscriptionPlans/SubscriptionPlans.vue'),
      },
      {
        path: 'prayers',
        name: 'AdminPrayers',
        component: () => import('../views/Admin/Prayers/Prayers.vue'),
      },
      {
        path: 'news',
        name: 'AdminNews',
        component: () => import('../views/Admin/News/News.vue'),
      },
      {
        path: 'churches',
        name: 'AdminChurches',
        component: () => import('../views/Admin/Churches/Churches.vue'),
      },
      {
        path: 'products',
        name: 'AdminProducts',
        component: () => import('../views/Admin/Products/Products.vue'),
      },
      {
        path: 'matrimony',
        name: 'AdminMatrimony',
        component: () => import('../views/Admin/Matrimony/Matrimony.vue'),
      },
      {
        path: 'languages',
        name: 'AdminLanguages',
        component: () => import('../views/Admin/Languages/Languages.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const { data: { session } } = await supabase.auth.getSession();
  console.log('Supabase Session:', session);

  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!session) {
      next('/login');
      return;
    }

    if (to.matched.some(record => record.meta.requiresAdmin)) {
      try {
        const response = await axios.get(`/api/users/${session.user.id}`, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        const profile = response.data; // Axios response wraps the actual data in .data
        console.log('User Profile from Backend:', profile);

        if (!profile || !profile.data || profile.data.role !== 'admin') {
          next('/');
          return;
        }
      } catch (err) {
        console.error('Error fetching user role:', err);
        next('/');
        return;
      }
    }
  }
  next();
});

export default router