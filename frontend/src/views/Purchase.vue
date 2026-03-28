<template>
  <div class="purchase-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>鲜叶收购管理</span>
          <el-button type="primary" @click="showDialog = true">新增收购</el-button>
        </div>
      </template>

      <!-- 搜索过滤 -->
      <el-row :gutter="20" style="margin-bottom: 20px">
        <el-col :xs="24" :sm="12" :md="8">
          <el-input v-model="searchForm.supplier" placeholder="供应商名称" clearable />
        </el-col>
        <el-col :xs="24" :sm="12" :md="8">
          <el-select v-model="searchForm.status" placeholder="状态" clearable>
            <el-option label="待加工" value="pending" />
            <el-option label="加工中" value="processing" />
            <el-option label="已加工" value="completed" />
          </el-select>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
        </el-col>
      </el-row>

      <!-- 数据表格 -->
      <el-table :data="tableData" stripe v-loading="loading">
        <el-table-column prop="supplier" label="供应商" width="120" />
        <el-table-column prop="teaType" label="品种" width="100" />
        <el-table-column prop="grade" label="等级" width="80" />
        <el-table-column prop="weight" label="重量(斤)" width="100" />
        <el-table-column prop="unitPrice" label="单价(元/斤)" width="120" />
        <el-table-column prop="totalAmount" label="总金额(元)" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50]"
        :total="total"
        layout="total, sizes, prev, pager, next"
        style="margin-top: 20px; text-align: right"
      />
    </el-card>

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="showDialog" :title="editingId ? '编辑收购' : '新增收购'" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="供应商">
          <el-input v-model="form.supplier" />
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model="form.phone" />
        </el-form-item>
        <el-form-item label="茶叶品种">
          <el-input v-model="form.teaType" />
        </el-form-item>
        <el-form-item label="等级">
          <el-select v-model="form.grade">
            <el-option label="特级" value="特级" />
            <el-option label="一级" value="一级" />
            <el-option label="二级" value="二级" />
            <el-option label="三级" value="三级" />
          </el-select>
        </el-form-item>
        <el-form-item label="重量(斤)">
          <el-input-number v-model="form.weight" :min="0" />
        </el-form-item>
        <el-form-item label="单价(元/斤)">
          <el-input-number v-model="form.unitPrice" :min="0" :precision="2" />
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
import { purchase } from '../api/services'
import { ElMessage, ElMessageBox } from 'element-plus'

const tableData = ref([])
const loading = ref(false)
const showDialog = ref(false)
const editingId = ref(null)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const searchForm = ref({
  supplier: '',
  status: ''
})

const form = ref({
  supplier: '',
  phone: '',
  teaType: '',
  grade: '一级',
  weight: 0,
  unitPrice: 0,
  remark: ''
})

const statusText = (status) => {
  const map = { pending: '待加工', processing: '加工中', completed: '已加工' }
  return map[status] || status
}

const statusType = (status) => {
  const map = { pending: 'info', processing: 'warning', completed: 'success' }
  return map[status] || 'info'
}

const loadData = async () => {
  loading.value = true
  try {
    const res = await purchase.list({
      supplier: searchForm.value.supplier,
      status: searchForm.value.status,
      page: currentPage.value,
      limit: pageSize.value
    })
    tableData.value = res.data
    total.value = res.total
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  currentPage.value = 1
  loadData()
}

const handleEdit = (row) => {
  editingId.value = row._id
  form.value = { ...row }
  showDialog.value = true
}

const handleSave = async () => {
  try {
    if (editingId.value) {
      await purchase.update(editingId.value, form.value)
      ElMessage.success('更新成功')
    } else {
      await purchase.create(form.value)
      ElMessage.success('创建成功')
    }
    showDialog.value = false
    editingId.value = null
    form.value = { supplier: '', phone: '', teaType: '', grade: '一级', weight: 0, unitPrice: 0, remark: '' }
    loadData()
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定删除此记录?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await purchase.delete(id)
      ElMessage.success('删除成功')
      loadData()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.purchase-page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
