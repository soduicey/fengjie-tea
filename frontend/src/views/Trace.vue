<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>产品追溯</span>
        </div>
      </template>

      <!-- 追溯码查询 -->
      <el-row :gutter="20" style="margin-bottom: 20px">
        <el-col :xs="24" :sm="16">
          <el-input v-model="searchCode" placeholder="输入追溯码或扫描二维码" clearable />
        </el-col>
        <el-col :xs="24" :sm="8">
          <el-button type="primary" @click="handleQuery" style="width: 100%">查询</el-button>
        </el-col>
      </el-row>

      <!-- 追溯信息展示 -->
      <el-collapse v-if="traceInfo" style="margin-top: 20px">
        <el-collapse-item title="基本信息" name="1">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="追溯码">{{ traceInfo.code }}</el-descriptions-item>
            <el-descriptions-item label="品种">{{ traceInfo.teaType }}</el-descriptions-item>
            <el-descriptions-item label="等级">{{ traceInfo.grade }}</el-descriptions-item>
            <el-descriptions-item label="批次号">{{ traceInfo.batchNo }}</el-descriptions-item>
          </el-descriptions>
        </el-collapse-item>

        <el-collapse-item title="生产信息" name="2">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="加工批次">{{ traceInfo.production?.batchNo }}</el-descriptions-item>
            <el-descriptions-item label="加工日期">{{ formatDate(traceInfo.production?.date) }}</el-descriptions-item>
            <el-descriptions-item label="加工人员">{{ traceInfo.production?.operator }}</el-descriptions-item>
          </el-descriptions>
          <div style="margin-top: 20px">
            <h4>加工工序</h4>
            <el-timeline>
              <el-timeline-item v-if="traceInfo.production?.steps?.withering" timestamp="萎凋" placement="top">
                <p>时长: {{ traceInfo.production.steps.withering.duration }}小时</p>
              </el-timeline-item>
              <el-timeline-item v-if="traceInfo.production?.steps?.fixing" timestamp="杀青" placement="top">
                <p>温度: {{ traceInfo.production.steps.fixing.temperature }}℃</p>
              </el-timeline-item>
              <el-timeline-item v-if="traceInfo.production?.steps?.rolling" timestamp="揉捻" placement="top">
                <p>压力: {{ traceInfo.production.steps.rolling.pressure }}</p>
              </el-timeline-item>
              <el-timeline-item v-if="traceInfo.production?.steps?.drying" timestamp="干燥" placement="top">
                <p>温度: {{ traceInfo.production.steps.drying.temperature }}℃</p>
              </el-timeline-item>
            </el-timeline>
          </div>
        </el-collapse-item>

        <el-collapse-item title="质检信息" name="3">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="质检日期">{{ formatDate(traceInfo.quality?.date) }}</el-descriptions-item>
            <el-descriptions-item label="综合评分">{{ traceInfo.quality?.scores?.total }}</el-descriptions-item>
            <el-descriptions-item label="等级">{{ traceInfo.quality?.grade }}</el-descriptions-item>
          </el-descriptions>
          <div style="margin-top: 20px">
            <h4>评分详情</h4>
            <el-row :gutter="20">
              <el-col :xs="12" :sm="6">
                <div class="score-item">
                  <div class="score-label">外观</div>
                  <div class="score-value">{{ traceInfo.quality?.scores?.appearance }}</div>
                </div>
              </el-col>
              <el-col :xs="12" :sm="6">
                <div class="score-item">
                  <div class="score-label">汤色</div>
                  <div class="score-value">{{ traceInfo.quality?.scores?.liquid }}</div>
                </div>
              </el-col>
              <el-col :xs="12" :sm="6">
                <div class="score-item">
                  <div class="score-label">香气</div>
                  <div class="score-value">{{ traceInfo.quality?.scores?.aroma }}</div>
                </div>
              </el-col>
              <el-col :xs="12" :sm="6">
                <div class="score-item">
                  <div class="score-label">滋味</div>
                  <div class="score-value">{{ traceInfo.quality?.scores?.taste }}</div>
                </div>
              </el-col>
            </el-row>
          </div>
        </el-collapse-item>

        <el-collapse-item title="仓储信息" name="4">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="入库日期">{{ formatDate(traceInfo.warehouse?.date) }}</el-descriptions-item>
            <el-descriptions-item label="仓库位置">{{ traceInfo.warehouse?.location }}</el-descriptions-item>
            <el-descriptions-item label="入库重量">{{ traceInfo.warehouse?.weight }}斤</el-descriptions-item>
          </el-descriptions>
        </el-collapse-item>
      </el-collapse>

      <!-- 追溯码列表 -->
      <el-table :data="tableData" stripe v-loading="loading" style="margin-top: 20px">
        <el-table-column prop="code" label="追溯码" width="150" />
        <el-table-column prop="batchNo" label="批次号" width="150" />
        <el-table-column prop="teaType" label="品种" width="100" />
        <el-table-column prop="grade" label="等级" width="80" />
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button link type="primary" @click="searchCode = row.code; handleQuery()">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { trace } from '../api/services'
import { ElMessage } from 'element-plus'

const searchCode = ref('')
const tableData = ref([])
const loading = ref(false)
const traceInfo = ref(null)

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('zh-CN')
}

const handleQuery = async () => {
  if (!searchCode.value) {
    ElMessage.warning('请输入追溯码')
    return
  }

  try {
    const res = await trace.query(searchCode.value)
    traceInfo.value = res
  } catch (error) {
    ElMessage.error('追溯码不存在或查询失败')
    traceInfo.value = null
  }
}

const loadData = async () => {
  loading.value = true
  try {
    const res = await trace.list({ limit: 20 })
    tableData.value = res.data
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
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

.score-item {
  text-align: center;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.score-label {
  font-size: 12px;
  color: #909399;
  margin-bottom: 5px;
}

.score-value {
  font-size: 24px;
  font-weight: bold;
  color: #409eff;
}
</style>
