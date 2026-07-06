<script setup lang="ts">
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()

userStore.setUserInfo({
  id: 1,
  name: 'Admin',
  role: 'admin',
})
const menuItems = [
  {
    path: '/',
    title: '首页',
  },
  {
    path: '/about',
    title: '关于',
  },
]
</script>

<template>
  <div class="basic-layout">
    <aside class="basic-layout__sider">
      <div class="basic-layout__brand">Vue3 Admin</div>

      <nav class="basic-layout__menu">
        <RouterLink
          v-for="item in menuItems"
          :key="item.path"
          class="basic-layout__menu-item"
          active-class="is-active"
          :to="item.path"
        >
          {{ item.title }}
        </RouterLink>
      </nav>
    </aside>

    <section class="basic-layout__main">
      <header class="basic-layout__header">
        <span>后台管理系统</span>
        <!--使用-->
        <span>{{ userStore.username }}</span>
      </header>

      <main class="basic-layout__content">
        <RouterView />
      </main>
    </section>
  </div>
</template>

<style scoped>
.basic-layout {
  min-height: 100vh;
  display: flex;
  background: #f5f7fb;
  color: #1f2937;
}
.basic-layout__header {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 600;
}
.basic-layout__sider {
  width: 220px;
  background: #111827;
  color: #fff;
}

.basic-layout__brand {
  height: 56px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-size: 18px;
  font-weight: 600;
  border-bottom: 1px solid rgb(255 255 255 / 10%);
}

.basic-layout__menu {
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 8px;
}

.basic-layout__menu-item {
  padding: 10px 12px;
  border-radius: 6px;
  color: #cbd5e1;
  text-decoration: none;
}

.basic-layout__menu-item:hover,
.basic-layout__menu-item.is-active {
  background: #2563eb;
  color: #fff;
}

.basic-layout__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.basic-layout__header {
  height: 56px;
  display: flex;
  align-items: center;
  padding: 0 24px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 600;
}

.basic-layout__content {
  flex: 1;
  padding: 24px;
}
</style>
