<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>加工记录管理</span>
          <el-button type="primary" @click="showDialog = true">新增加工</el-button>
        </div>
      </template>
      <el-table :data="tableData" stripe v-loading="loading">
        <el-table-column prop="batchNo" label="批次号" width="150" />
        <el-table-column prop="teaType" label="品种" width="100" />
        <el-table-column prop="inputWeight" label="原料重量(斤)" width="120" />
        <el-table-column prop="outputWeight" label="成品重量(斤)" width="120" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="showDialog" title="新增加工记录" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="茶叶品种">
          <el-input v-model="form.teaType" />
        </el-form-item>
        <el-form-item label="原料重量(斤)">
          <el-input-number v-model="form.inputWeight" :min="0" />
        </el-form-item>
        <el-form-item label="加工人员">
          <el-input v-model="form.operator" />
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
import { processing } from '../api/services'
import { ElMessage } from 'element-plus'

const tableData = ref([])
const loading = ref(false)
const showDialog = ref(false)

const form = ref({
  teaType: '',
  inputWeight: 0,
  operator: ''
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await processing.list({ limit: 20 })
    tableData.value = res.data
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleEdit = (row) => {
  console.log('编辑:', row)
}

const handleSave = async () => {
  try {
    await processing.create(form.value)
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
