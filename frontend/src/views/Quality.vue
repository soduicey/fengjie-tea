<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>质检管理</span>
          <el-button type="primary" @click="showDialog = true">新增质检</el-button>
        </div>
      </template>
      <el-table :data="tableData" stripe v-loading="loading">
        <el-table-column prop="batchNo" label="批次号" width="150" />
        <el-table-column prop="teaType" label="品种" width="100" />
        <el-table-column prop="totalScore" label="综合评分" width="100" />
        <el-table-column prop="grade" label="等级" width="100" />
        <el-table-column prop="status" label="状态" width="100" />
      </el-table>
    </el-card>

    <el-dialog v-model="showDialog" title="新增质检记录" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="批次号">
          <el-input v-model="form.batchNo" />
        </el-form-item>
        <el-form-item label="品种">
          <el-input v-model="form.teaType" />
        </el-form-item>
        <el-form-item label="外观评分">
          <el-rate v-model="form.appearanceScore" />
        </el-form-item>
        <el-form-item label="汤色评分">
          <el-rate v-model="form.liquidScore" />
        </el-form-item>
        <el-form-item label="香气评分">
          <el-rate v-model="form.aromaScore" />
        </el-form-item>
        <el-form-item label="滋味评分">
          <el-rate v-model="form.tasteScore" />
        </el-form-item>
        <el-form-item label="叶底评分">
          <el-rate v-model="form.leafScore" />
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
import { quality } from '../api/services'
import { ElMessage } from 'element-plus'

const tableData = ref([])
const loading = ref(false)
const showDialog = ref(false)

const form = ref({
  batchNo: '',
  teaType: '',
  appearanceScore: 0,
  liquidScore: 0,
  aromaScore: 0,
  tasteScore: 0,
  leafScore: 0
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await quality.list({ limit: 20 })
    tableData.value = res.data
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleSave = async () => {
  try {
    await quality.create(form.value)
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
