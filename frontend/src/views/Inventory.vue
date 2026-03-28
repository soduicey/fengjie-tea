<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>库存管理</span>
        </div>
      </template>

      <!-- 库存统计 -->
      <el-row :gutter="20" style="margin-bottom: 20px">
        <el-col :xs="24" :sm="12" :md="6">
          <el-statistic title="总库存(斤)" :value="stats.totalStock" />
        </el-col>
        <el-col :xs="24" :sm="12" :md="6">
          <el-statistic title="库存价值(元)" :value="stats.totalValue" :precision="2" />
        </el-col>
      </el-row>

      <!-- 库存列表 -->
      <el-table :data="tableData" stripe v-loading="loading">
        <el-table-column prop="batchNo" label="批次号" width="150" />
        <el-table-column prop="teaType" label="品种" width="100" />
        <el-table-column prop="grade" label="等级" width="80" />
        <el-table-column prop="currentStock" label="库存(斤)" width="100" />
        <el-table-column prop="unitPrice" label="单价(元/斤)" width="120" />
        <el-table-column prop="traceCode" label="追溯码" width="150" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleOut(row)">出库</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 出库对话框 -->
    <el-dialog v-model="showOutDialog" title="出库" width="400px">
      <el-form :model="outForm" label-width="100px">
        <el-form-item label="出库数量(斤)">
          <el-input-number v-model="outForm.quantity" :min="0" :max="currentInventory?.currentStock" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="outForm.remark" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showOutDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSaveOut">确认出库</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { inventory } from '../api/services'
import { ElMessage } from 'element-plus'

const tableData = ref([])
const loading = ref(false)
const showOutDialog = ref(false)
const currentInventory = ref(null)

const stats = ref({
  totalStock: 0,
  totalValue: 0
})

const outForm = ref({
  quantity: 0,
  remark: ''
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await inventory.list({ limit: 50 })
    tableData.value = res.data

    const statsRes = await inventory.stats()
    stats.value.totalStock = statsRes.totalInventory?.totalStock || 0
    stats.value.totalValue = statsRes.totalInventory?.totalValue || 0
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleOut = (row) => {
  currentInventory.value = row
  outForm.value = { quantity: 0, remark: '' }
  showOutDialog.value = true
}

const handleSaveOut = async () => {
  try {
    await inventory.out(currentInventory.value._id, outForm.value)
    ElMessage.success('出库成功')
    showOutDialog.value = false
    loadData()
  } catch (error) {
    ElMessage.error('出库失败')
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
