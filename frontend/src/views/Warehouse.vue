<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>毛茶入库管理</span>
          <el-button type="primary" @click="showDialog = true">新增入库</el-button>
        </div>
      </template>
      <el-table :data="tableData" stripe v-loading="loading">
        <el-table-column prop="batchNo" label="批次号" width="150" />
        <el-table-column prop="teaType" label="品种" width="100" />
        <el-table-column prop="grade" label="等级" width="80" />
        <el-table-column prop="weight" label="重量(斤)" width="100" />
        <el-table-column prop="traceCode" label="追溯码" width="150" />
        <el-table-column prop="location" label="仓库位置" width="120" />
        <el-table-column prop="status" label="状态" width="100" />
      </el-table>
    </el-card>

    <el-dialog v-model="showDialog" title="新增入库记录" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="批次号">
          <el-input v-model="form.batchNo" />
        </el-form-item>
        <el-form-item label="品种">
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
        <el-form-item label="仓库位置">
          <el-input v-model="form.location" />
        </el-form-item>
        <el-form-item label="单价(元/斤)">
          <el-input-number v-model="form.unitPrice" :min="0" :precision="2" />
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
import { warehouse } from '../api/services'
import { ElMessage } from 'element-plus'

const tableData = ref([])
const loading = ref(false)
const showDialog = ref(false)

const form = ref({
  batchNo: '',
  teaType: '',
  grade: '一级',
  weight: 0,
  location: '',
  unitPrice: 0
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await warehouse.list({ limit: 20 })
    tableData.value = res.data
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleSave = async () => {
  try {
    await warehouse.create(form.value)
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
