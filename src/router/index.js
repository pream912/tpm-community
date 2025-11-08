import { createRouter, createWebHistory } from 'vue-router'
import { createClient } from '@supabase/supabase-js';
import axios from 'axios';

import Home from '@/views/Home.vue'
import Audio from '@/views/Audio.vue'
import News from '@/views/News.vue'
import SingleNews from '@/views/SingleNews.vue'
import Churches from '@/views/Churches.vue'
import Profile from '@/views/Profile.vue'
import Store from '@/pages/Store.vue'
import Scripts from '@/views/Scripts.vue'
import Login from '@/views/Auth/Login.vue'
import AdminDashboard from '../views/Admin/Dashboard/Dashboard.vue'
import AdminUsers from '../views/Admin/Users/Users.vue'
import AdminSongs from '../views/Admin/Songs/Songs.vue'
import AdminCategories from '../views/Admin/Categories/Categories.vue'
import AdminSubcategories from '../views/Admin/Subcategories/Subcategories.vue'
import AdminSubscriptionPlans from '../views/Admin/SubscriptionPlans/SubscriptionPlans.vue'
import AdminPrayers from '../views/Admin/Prayers/Prayers.vue'
import AdminNews from '../views/Admin/News/News.vue'
import AdminChurches from '../views/Admin/Churches/Churches.vue'
import AdminProducts from '../views/Admin/Products/Products.vue'
import AdminProductCategories from '../views/Admin/Products/Categories.vue'
import AdminProductSubcategories from '../views/Admin/Products/Subcategories.vue'
import AdminMatrimony from '../views/Admin/Matrimony/Matrimony.vue'
import AdminLanguages from '../views/Admin/Languages/Languages.vue'
import AdminScripts from '../views/Admin/Scripts/Scripts.vue'
import AdminScriptCategories from '../views/Admin/Scripts/Categories.vue'
import AdminScriptSubcategories from '../views/Admin/Scripts/Subcategories.vue'
import AdminLayout from '@/layouts/admin/Admin.vue';
import DefaultLayout from '@/layouts/default/Default.vue';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase };

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Home',
        component: Home,
      },
      {
        path: 'audio',
        name: 'Audio',
        component: Audio,
      },
      {
        path: 'scripts',
        name: 'Scripts',
        component: Scripts,
      },
      {
        path: 'news',
        name: 'News',
        component: News,
      },
      {
        path: 'news/:id',
        name: 'SingleNews',
        component: SingleNews,
      },
      {
        path: 'churches',
        name: 'Churches',
        component: Churches,
      },
      {
        path: 'profile',
        name: 'Profile',
        component: Profile,
      },
      {
        path: 'store',
        name: 'Store',
        component: Store,
      },
      {
        path: 'matrimony',
        name: 'Matrimony',
        component: () => import('@/pages/Matrimony.vue'),
      },
      {
        path: 'matrimony/my-profile',
        name: 'MyMatrimonyProfile',
        component: () => import('@/pages/MatrimonyForm.vue'),
      },
      {
        path: 'matrimony/search',
        name: 'MatrimonySearch',
        component: () => import('@/pages/MatrimonySearch.vue'),
      },
      {
        path: 'matrimony/profiles/:id',
        name: 'ViewMatrimonyProfile',
        component: () => import('@/pages/MatrimonyProfile.vue'),
      },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: AdminDashboard,
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: AdminUsers,
      },
      {
        path: 'songs',
        name: 'AdminSongs',
        component: AdminSongs,
      },
      {
        path: 'categories',
        name: 'AdminCategories',
        component: AdminCategories,
      },
      {
        path: 'subcategories',
        name: 'AdminSubcategories',
        component:  AdminSubcategories,
      },
      {
        path: 'subscription-plans',
        name: 'AdminSubscriptionPlans',
        component: AdminSubscriptionPlans,
      },
      {
        path: 'prayers',
        name: 'AdminPrayers',
        component: AdminPrayers,
      },
      {
        path: 'news',
        name: 'AdminNews',
        component: () => import('../views/Admin/News/News.vue'),
      },
      {
        path: 'news/categories',
        name: 'AdminNewsCategories',
        component: () => import('../views/Admin/News/Categories.vue'),
      },
      {
        path: 'news/subcategories',
        name: 'AdminNewsSubcategories',
        component: () => import('../views/Admin/News/Subcategories.vue'),
      },
      {
        path: 'churches',
        name: 'AdminChurches',
        component: AdminChurches,
      },
      {
        path: 'products',
        name: 'AdminProducts',
        component: AdminProducts,
      },
      {
        path: 'products/categories',
        name: 'AdminProductCategories',
        component: AdminProductCategories,
      },
      {
        path: 'products/subcategories',
        name: 'AdminProductSubcategories',
        component: AdminProductSubcategories,
      },
      {
        path: 'matrimony',
        name: 'AdminMatrimony',
        component: AdminMatrimony,
      },
      {
        path: 'matrimony/pending',
        name: 'AdminMatrimonyPending',
        component: () => import('@/views/Admin/Matrimony/Pending.vue'),
      },
      {
        path: 'languages',
        name: 'AdminLanguages',
        component: AdminLanguages,
      },
      {
        path: 'scripts',
        name: 'AdminScripts',
        component: AdminScripts,
      },
      {
        path: 'scripts/categories',
        name: 'AdminScriptCategories',
        component: AdminScriptCategories,
      },
      {
        path: 'scripts/subcategories',
        name: 'AdminScriptSubcategories',
        component: AdminScriptSubcategories,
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