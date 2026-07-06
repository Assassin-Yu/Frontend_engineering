import { createRouter, createWebHistory } from 'vue-router'

// createRouter：创建路由实例。
// createWebHistory：使用正常 URL 模式，比如 /dashboard。
// routes：路由表，定义路径和页面组件的对应关系。
// () => import(...)：路由懒加载，访问这个页面时才加载对应组件，后台项目很常用。

//路由结构要从“页面直接挂载”变成“布局包页面”。
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/BasicLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/HomeView.vue'),
        },
        {
          path: 'about',
          name: 'about',
          component: () => import('@/views/AboutView.vue'),
        },
      ],
    },
  ],
})

export default router
