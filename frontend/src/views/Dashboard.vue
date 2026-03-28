<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>今日收购</span>
            </div>
          </template>
          <div class="stat-value">{{ stats.todayPurchase }}</div>
          <div class="stat-unit">斤</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>库存总量</span>
            </div>
          </template>
          <div class="stat-value">{{ stats.totalInventory }}</div>
          <div class="stat-unit">斤</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>待处理订单</span>
            </div>
          </template>
          <div class="stat-value">{{ stats.pendingOrders }}</div>
          <div class="stat-unit">个</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="6">
        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>库存价值</span>
            </div>
          </template>
          <div class="stat-value">¥{{ stats.inventoryValue }}</div>
          <div class="stat-unit">元</div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>最近收购记录</span>
            </div>
          </template>
          <el-table :data="recentPurchases" stripe>
            <el-table-column prop="supplier" label="供应商" width="120" />
            <el-table-column prop="teaType" label="品种" width="100" />
            <el-table-column prop="weight" label="重量(斤)" width="100" />
            <el-table-column prop="date" label="日期" width="150" />
          </el-table>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>最近订单</span>
            </div>
          </template>
          <el-table :data="recentOrders" stripe>
            <el-table-column prop="orderNo" label="订单号" width="120" />
            <el-table-column prop="customerName" label="客户" width="100" />
            <el-table-column prop="totalAmount" label="金额" width="100" />
            <el-table-column prop="status" label="状态" width="100" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { purchase, order, inventory } from '../api/services'

const stats = ref({
  todayPurchase: 0,
  totalInventory: 0,
  pendingOrders: 0,
  inventoryValue: 0
})

const recentPurchases = ref([])
const recentOrders = ref([])

onMounted(async () => {
  try {
    // 获取最近收购记录
    const purchaseRes = await purchase.list({ limit: 5 })
    recentPurchases.value = purchaseRes.data

    // 获取最近订单
    const orderRes = await order.list({ limit: 5 })
    recentOrders.value = orderRes.data

    // 获取库存统计
    const inventoryRes = await inventory.stats()
    stats.value.totalInventory = inventoryRes.totalInventory?.totalStock || 0
    stats.value.inventoryValue = (inventoryRes.totalInventory?.totalValue || 0).toFixed(2)

    // 计算今日收购
    const today = new Date().toDateString()
    stats.value.todayPurchase = recentPurchases.value
      .filter(p => new Date(p.date).toDateString() === today)
      .reduce((sum, p) => sum + p.weight, 0)

    // 计算待处理订单
    stats.value.pendingOrders = recentOrders.value.filter(o => o.status === 'pending').length
  } catch (error) {
    console.error('获取数据失败:', error)
  }
})
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.stat-card {
  text-align: center;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
  margin: 20px 0;
}

.stat-unit {
  color: #909399;
  font-size: 14px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
