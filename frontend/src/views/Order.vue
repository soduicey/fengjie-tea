<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>订单管理</span>
          <el-button type="primary" @click="showDialog = true">新增订单</el-button>
        </div>
      </template>
      <el-table :data="tableData" stripe v-loading="loading">
        <el-table-column prop="orderNo" label="订单号" width="150" />
        <el-table-column prop="customerName" label="客户" width="120" />
        <el-table-column prop="totalAmount" label="金额(元)" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="success" @click="handleConfirm(row._id)" v-if="row.status === 'pending'">确认</el-button>
            <el-button link type="warning" @click="handleShip(row._id)" v-if="row.status === 'confirmed'">发货</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="showDialog" title="新增订单" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="客户名称">
          <el-input v-model="form.customerName" />
        </el-form-item>
        <el-form-item label="收货地址">
          <el-input v-model="form.shippingAddress" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { order } from '../api/services'
import { ElMessage } from 'element-plus'

const tableData = ref([])
const loading = ref(false)
const showDialog = ref(false)

const form = ref({
  customerName: '',
  shippingAddress: '',
  remark: ''
})

const statusText = (status) => {
  const map = {
    pending: '待确认',
    confirmed: '已确认',
    shipped: '已发货',
    completed: '已完成',
    cancelled: '已取消'
  }
  return map[status] || status
}

const statusType = (status) => {
  const map = {
    pending: 'info',
    confirmed: 'warning',
    shipped: 'primary',
    completed: 'success',
    cancelled: 'danger'
  }
  return map[status] || 'info'
}

const loadData = async () => {
  loading.value = true
  try {
    const res = await order.list({ limit: 20 })
    tableData.value = res.data
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleEdit = (row) => {
  console.log('编辑订单:', row)
}

const handleConfirm = async (id) => {
  try {
    await order.confirm(id)
    ElMessage.success('订单已确认')
    loadData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleShip = async (id) => {
  try {
    await order.ship(id)
    ElMessage.success('订单已发货')
    loadData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleSave = async () => {
  try {
    await order.create(form.value)
    ElMessage.success('创建成功')
    showDialog.value = false
    loadData()
  } catch (error) {
    ElMessage.error('保存失败')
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
