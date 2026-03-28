<template>
  <div class="layout">
    <el-container>
      <el-aside width="200px" class="sidebar">
        <div class="logo">🍵 凤杰茶叶</div>
        <el-menu :default-active="activeMenu" router>
          <el-menu-item index="/" icon="House">仪表板</el-menu-item>
          
          <el-sub-menu index="production" title="生产管理" icon="Factory">
            <el-menu-item index="/purchase">鲜叶收购</el-menu-item>
            <el-menu-item index="/processing">加工记录</el-menu-item>
            <el-menu-item index="/quality">质检管理</el-menu-item>
            <el-menu-item index="/warehouse">毛茶入库</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="sales" title="销售管理" icon="ShoppingCart">
            <el-menu-item index="/customer">客户管理</el-menu-item>
            <el-menu-item index="/order">订单管理</el-menu-item>
            <el-menu-item index="/inventory">库存管理</el-menu-item>
          </el-sub-menu>

          <el-menu-item index="/trace" icon="Search">产品追溯</el-menu-item>
        </el-menu>
      </el-aside>

      <el-container>
        <el-header class="header">
          <div class="header-right">
            <el-dropdown @command="handleCommand">
              <span class="el-dropdown-link">
                {{ user?.name }} <el-icon class="el-icon--right"><arrow-down /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>

        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const user = computed(() => authStore.user)
const activeMenu = computed(() => route.path)

const handleCommand = (command) => {
  if (command === 'logout') {
    authStore.logout()
    ElMessage.success('已退出登录')
    router.push('/login')
  }
}
</script>

<style scoped>
.layout {
  height: 100vh;
}

.sidebar {
  background-color: #545c64;
  overflow-y: auto;
}

.logo {
  color: white;
  text-align: center;
  padding: 20px;
  font-size: 18px;
  font-weight: bold;
  border-bottom: 1px solid #444;
}

.header {
  background-color: #fff;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 20px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.el-dropdown-link {
  cursor: pointer;
  color: #409eff;
}
</style>
