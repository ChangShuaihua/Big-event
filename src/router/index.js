import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores'
// createRouter 创建路由实例
// 配置 history 模式
// 1. history模式：createWebHistory 地址栏不带#
// 2.hash模式： createWebHashHistory 地址栏带#

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),//vite中的环境变量
  routes: [
    { path: '/login', component:() => import('@/views/login/LoginPage.vue')},//登录页
    {path:'/',
      component:() => import('@/views/layout/LayoutContainer.vue'),
      redirect:'/article/manage',
      children:[
        {path:'/article/manage',
          component: () => import('@/views/article/ArticleManage.vue')
        },
        {
        path:'/article/channel',
         component: () => import('@/views/article/ArticleChannel.vue')
        },
        {
        path:'/user/avatar',
         component: () => import('@/views/user/UserAvatar.vue')
        },
        {
        path:'/user/password',
         component: () => import('@/views/user/UserPassword.vue')
        },
        {
        path:'/user/profile',
         component: () => import('@/views/user/UserProfile.vue')
        }
      ]
    }
  ]
})


// 登陆访问拦截 =>默认直接放行
// 根据返回值决定，是放行还是拦截
// 返回值
// 1.undefined/true 直接放行
// 如果返回了路径
router.beforeEach((to) => {
// 如果没有token， 且访问的是非登陆页，拦截到登录页，其他情况正常放行
const useStore = useUserStore()
if(!useStore.token && to.path !== '/login')  return '/login'
return true
})

export default router
