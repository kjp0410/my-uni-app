<template>
  <StationLayout :stationId="stationId" :stationName="stationName">
    <view class="alarms-page">
      <!-- Filter Bar -->
      <view class="filter-bar">
        <view class="filters-row">
          <!-- Level Filter Dropdown -->
          <view class="filter-dropdown">
            <view 
              class="filter-btn" 
              :class="{ active: activeLevel !== 'all' }"
              @click.stop="showLevelDropdown = !showLevelDropdown"
            >
              <text>{{ levelFilters.find(l => l.key === activeLevel)?.label }}</text>
              <Icon name="expand_more" />
            </view>
            <view v-if="showLevelDropdown" class="dropdown-menu" @click.stop>
              <view 
                v-for="level in levelFilters" 
                :key="level.key"
                class="dropdown-item"
                :class="{ selected: activeLevel === level.key }"
                @click="activeLevel = level.key; showLevelDropdown = false"
              >
                <text>{{ level.label }}</text>
              </view>
            </view>
          </view>

          <!-- Status Filter Dropdown -->
          <view class="filter-dropdown">
            <view 
              class="filter-btn" 
              :class="{ active: statusFilter !== 'all' }"
              @click.stop="showStatusDropdown = !showStatusDropdown"
            >
              <text>{{ statusOptions.find(s => s.value === statusFilter)?.label }}</text>
              <Icon name="expand_more" />
            </view>
            <view v-if="showStatusDropdown" class="dropdown-menu" @click.stop>
              <view 
                v-for="opt in statusOptions" 
                :key="opt.value"
                class="dropdown-item"
                :class="{ selected: statusFilter === opt.value }"
                @click="statusFilter = opt.value; showStatusDropdown = false"
              >
                <text>{{ opt.label }}</text>
              </view>
            </view>
          </view>

          <!-- Time Filter Dropdown -->
          <view class="filter-dropdown">
            <view 
              class="filter-btn"
              @click.stop="showTimeDropdown = !showTimeDropdown"
            >
              <text>{{ timeOptions.find(t => t.value === timeFilter)?.label }}</text>
              <Icon name="expand_more" />
            </view>
            <view v-if="showTimeDropdown" class="dropdown-menu dropdown-right" @click.stop>
              <view 
                v-for="opt in timeOptions" 
                :key="opt.value"
                class="dropdown-item"
                :class="{ selected: timeFilter === opt.value }"
                @click="timeFilter = opt.value; showTimeDropdown = false"
              >
                <text>{{ opt.label }}</text>
              </view>
            </view>
          </view>

          <view class="filter-spacer"></view>

          <!-- Clear Filters -->
          <view class="clear-btn" @click="clearFilters">
            <Icon name="filter_list_off" />
          </view>
        </view>
      </view>

      <!-- Summary Cards -->
      <view class="summary-cards">
        <view class="summary-card">
          <text class="summary-value critical">{{ alarmStats.critical }}</text>
          <text class="summary-label">严重</text>
        </view>
        <view class="summary-card">
          <text class="summary-value warning">{{ alarmStats.warning }}</text>
          <text class="summary-label">警告</text>
        </view>
        <view class="summary-card">
          <text class="summary-value primary">{{ alarmStats.pending }}</text>
          <text class="summary-label">待处理</text>
        </view>
      </view>

      <!-- Alarms List -->
      <scroll-view class="alarms-list" scroll-y :show-scrollbar="false">
        <view 
          v-for="alarm in filteredAlarms" 
          :key="alarm.id"
          class="alarm-card"
          :class="alarm.level"
          @click="showAlarmDetail(alarm)"
        >
          <view class="alarm-header">
            <view class="alarm-level-badge" :class="alarm.level">
              <Icon :name="getLevelIcon(alarm.level)" />
              <text>{{ getLevelText(alarm.level) }}</text>
            </view>
            <text class="alarm-time">{{ alarm.time }}</text>
          </view>
          <text class="alarm-title">{{ alarm.title }}</text>
          <text class="alarm-desc">{{ alarm.description }}</text>
          <view class="alarm-footer">
            <view class="alarm-source">
              <Icon name="memory" />
              <text>{{ alarm.source }}</text>
            </view>
            <view v-if="alarm.status !== 'resolved'" class="alarm-actions">
              <view class="action-btn" @click.stop="handleAcknowledge(alarm)">
                <Icon name="check" />
              </view>
              <view class="action-btn primary" @click.stop="createWorkOrder(alarm)">
                <Icon name="assignment" />
              </view>
            </view>
            <view v-else class="resolved-badge">
              <Icon name="check_circle" />
              <text>已处理</text>
            </view>
          </view>
        </view>

        <view v-if="filteredAlarms.length === 0" class="empty-state">
          <Icon name="notifications_off" custom-class="empty-icon" />
          <text class="empty-text">暂无告警信息</text>
        </view>

        <view class="list-spacer"></view>
      </scroll-view>

      <!-- Alarm Detail Modal -->
      <view v-if="selectedAlarm" class="modal-overlay" @click="selectedAlarm = null">
        <view class="modal-sheet" @click.stop>
          <view class="sheet-handle">
            <view class="handle-bar"></view>
          </view>
          <view class="sheet-header">
            <view class="text-xl font-bold text-slate-900">{{ routeName || stationName }}</view>
            <view class="text-xs text-slate-500 mt-1">ID: {{ stationId }}</view>
            <view class="alarm-level-badge large" :class="selectedAlarm.level">
              <Icon :name="getLevelIcon(selectedAlarm.level)" />
              <text>{{ getLevelText(selectedAlarm.level) }}</text>
            </view>
            <view class="close-btn" @click="selectedAlarm = null">
              <Icon name="close" />
            </view>
          </view>
          <scroll-view class="sheet-content" scroll-y :show-scrollbar="false">
            <text class="detail-title">{{ selectedAlarm.title }}</text>
            <text class="detail-desc">{{ selectedAlarm.description }}</text>
            
            <view class="detail-section">
              <text class="section-title">告警详情</text>
              <view class="detail-grid">
                <view class="detail-item">
                  <text class="detail-label">告警编号</text>
                  <text class="detail-value">{{ selectedAlarm.id }}</text>
                </view>
                <view class="detail-item">
                  <text class="detail-label">告警来源</text>
                  <text class="detail-value">{{ selectedAlarm.source }}</text>
                </view>
                <view class="detail-item">
                  <text class="detail-label">触发时间</text>
                  <text class="detail-value">{{ selectedAlarm.time }}</text>
                </view>
                <view class="detail-item">
                  <text class="detail-label">持续时长</text>
                  <text class="detail-value">{{ selectedAlarm.duration || '进行中' }}</text>
                </view>
              </view>
            </view>

            <view v-if="selectedAlarm.suggestion" class="detail-section">
              <text class="section-title">处理建议</text>
              <text class="suggestion-text">{{ selectedAlarm.suggestion }}</text>
            </view>
          </scroll-view>
          <view v-if="selectedAlarm.status !== 'resolved'" class="sheet-footer">
            <view class="footer-btn secondary" @click="handleAcknowledge(selectedAlarm)">
              <Icon name="check" />
              <text>确认告警</text>
            </view>
            <view class="footer-btn primary" @click="createWorkOrder(selectedAlarm)">
              <Icon name="assignment" />
              <text>创建工单</text>
            </view>
          </view>
        </view>
      </view>

      <!-- Toast -->
      <view v-if="toast" class="toast" :class="toast.type">
        <Icon :name="toast.type === 'success' ? 'check_circle' : 'info'" />
        <text>{{ toast.message }}</text>
      </view>

      <!-- FAB Button -->
      <view class="fab-btn" @click="showCreateModal = true">
        <Icon name="add" />
        <text>创建工单</text>
      </view>

      <!-- Create Work Order Modal -->
      <view v-if="showCreateModal" class="modal-overlay" @click="showCreateModal = false">
        <view class="modal-sheet" @click.stop>
          <view class="modal-header">
            <text class="modal-title">创建工单</text>
            <view class="close-btn" @click="showCreateModal = false">
              <Icon name="close" />
            </view>
          </view>
          <scroll-view class="modal-body" scroll-y :show-scrollbar="false">
            <view class="form-group">
              <text class="form-label">工单类型</text>
              <picker :value="workOrderType" :range="workOrderTypes" @change="e => workOrderType = e.detail.value">
                <view class="form-select">
                  <text>{{ workOrderTypes[workOrderType] }}</text>
                  <Icon name="expand_more" />
                </view>
              </picker>
            </view>
            <view class="form-group">
              <text class="form-label">关联设备</text>
              <input class="form-input" type="text" placeholder="搜索设备..." v-model="workOrderDevice" />
            </view>
            <view class="form-group">
              <text class="form-label">优先级</text>
              <view class="priority-btns">
                <view 
                  v-for="p in priorities" 
                  :key="p.value"
                  class="priority-btn"
                  :class="{ active: workOrderPriority === p.value, [p.value]: true }"
                  @click="workOrderPriority = p.value"
                >
                  <text>{{ p.label }}</text>
                </view>
              </view>
            </view>
            <view class="form-group">
              <text class="form-label">问题描述</text>
              <textarea class="form-textarea" placeholder="请描述告警详情..." v-model="workOrderDesc" :maxlength="500"></textarea>
            </view>
          </scroll-view>
          <view class="modal-footer">
            <view class="footer-btn secondary" @click="showCreateModal = false">
              <text>取消</text>
            </view>
            <view class="footer-btn primary" @click="submitWorkOrder">
              <text>提交工单</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </StationLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import StationLayout from '@/components/StationLayout.vue';
import { useStationData } from '@/composables/useStationConfig';
import Icon from '@/components/Icon.vue';

const stationId = ref('883-21');
const routeName = ref('');

const { stationName, config } = useStationData(stationId);

interface Alarm {
  id: string;
  source: string;
  title: string;
  description: string;
  level: 'critical' | 'major' | 'minor' | 'warning';
  time: string;
  status: 'pending' | 'processing' | 'resolved';
  duration?: string;
  suggestion?: string;
}

// Filters
const activeLevel = ref('all');
const statusFilter = ref<'all' | 'pending' | 'processing' | 'resolved'>('all');
const timeFilter = ref<'24h' | '7d' | '30d' | 'all'>('24h');

// Dropdown states
const showLevelDropdown = ref(false);
const showStatusDropdown = ref(false);
const showTimeDropdown = ref(false);

// Create work order modal
const showCreateModal = ref(false);
const workOrderType = ref(0);
const workOrderTypes = ['故障排查', '定期巡检', '组件更换'];
const workOrderDevice = ref('');
const workOrderPriority = ref('high');
const workOrderDesc = ref('');
const priorities = [
  { value: 'low', label: '低' },
  { value: 'medium', label: '中' },
  { value: 'high', label: '高' }
];

const levelFilters = [
  { key: 'all', label: '全部' },
  { key: 'critical', label: '严重', icon: 'warning' },
  { key: 'major', label: '重要', icon: 'error' },
  { key: 'minor', label: '次要', icon: 'info' },
  { key: 'warning', label: '预警', icon: 'notification_important' }
];

const statusOptions = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '未处理' },
  { value: 'processing', label: '处理中' },
  { value: 'resolved', label: '已关闭' }
];

const timeOptions = [
  { value: '24h', label: '24小时' },
  { value: '7d', label: '7天' },
  { value: '30d', label: '30天' },
  { value: 'all', label: '全部' }
];

// Clear all filters
const clearFilters = () => {
  activeLevel.value = 'all';
  statusFilter.value = 'all';
  timeFilter.value = '24h';
};

// Mock alarms data
const mockAlarms: Alarm[] = [
  {
    id: 'ALM-2024-0042',
    level: 'critical',
    source: '储能PCS',
    title: '电池簇温度过高 (65°C)',
    description: '检测到#3电池簇温度超过安全阈值，系统限制充放电功率。',
    time: '10:42:35',
    status: 'pending',
    duration: '25m',
    suggestion: '1. 检查空调冷却系统\n2. 查看BMS详细单体电压/温度数据'
  },
  {
    id: 'ALM-2024-0041',
    level: 'major',
    source: 'PV逆变器#3',
    title: '电网电压异常波动',
    description: 'A相电压波动超过10%，逆变器进入保护模式。',
    time: '09:15:20',
    status: 'pending',
    duration: '1h 52m',
    suggestion: '检查并网点电压，可能是电网侧原因'
  },
  {
    id: 'ALM-2024-0040',
    level: 'warning',
    source: '充电桩#05',
    title: '枪头温度接近阈值',
    description: '充电枪头温度达到55°C，已自动降流。',
    time: '08:00:00',
    status: 'resolved',
    duration: '15m'
  },
  {
    id: 'ALM-2024-0039',
    level: 'minor',
    source: '网关控制器',
    title: '通讯延迟 > 500ms',
    description: '与EMS服务器通讯延迟增加。',
    time: '昨天 23:45',
    status: 'resolved',
    duration: '2小时30分'
  },
  {
    id: 'ALM-2024-0038',
    level: 'critical',
    source: 'Grid',
    title: '并网保护动作',
    description: '孤岛保护触发，系统已离网。',
    time: '昨天 15:32',
    status: 'resolved',
    duration: '12分钟'
  },
  {
    id: 'ALM-2024-0037',
    level: 'major',
    source: '储能BMS',
    title: '电池SOC过低',
    description: 'SOC低于5%，强制停止放电。',
    time: '昨天 08:15',
    status: 'processing',
    duration: '2小时30分'
  }
];

// Alarm statistics
const alarmStats = computed(() => ({
  critical: mockAlarms.filter(a => a.level === 'critical').length,
  warning: mockAlarms.filter(a => a.level === 'warning' || a.level === 'major').length,
  pending: mockAlarms.filter(a => a.status === 'pending').length
}));

// Filtered alarms based on station config and UI filters
const filteredAlarms = computed(() => {
  let list = mockAlarms;

  // Filter by Station Config (Device Type)
  if (config.value) {
    list = list.filter(a => {
        if (a.source.includes('PCS') || a.source.includes('电池') || a.source.includes('BMS')) return config.value.hasESS;
        if (a.source.includes('PV') || a.source.includes('逆变器')) return config.value.hasPV;
        if (a.source.includes('充电桩')) return config.value.hasEVSE;
        if (a.source.includes('Grid')) return true;
        return true; 
    });
  }

  // Filter by Status
  if (statusFilter.value !== 'all') {
    list = list.filter(a => a.status === statusFilter.value);
  }

  // Filter by Level
  if (activeLevel.value !== 'all') {
    list = list.filter(a => a.level === activeLevel.value);
  }

  return list;
});

const getLevelIcon = (level: string) => {
  const map: Record<string, string> = {
    critical: 'warning',
    major: 'error',
    minor: 'info',
    warning: 'notification_important'
  };
  return map[level] || 'info';
};

const selectedAlarm = ref<Alarm | null>(null);
const toast = ref<{ message: string; type: 'success' | 'info' } | null>(null);



const getLevelText = (level: string) => {
  const map: Record<string, string> = {
    critical: '紧急',
    warning: '警告',
    info: '提示'
  };
  return map[level] || '提示';
};

const showAlarmDetail = (alarm: Alarm) => {
  selectedAlarm.value = alarm;
};

const showToast = (message: string, type: 'success' | 'info' = 'success') => {
  toast.value = { message, type };
  setTimeout(() => {
    toast.value = null;
  }, 2000);
};

const handleAcknowledge = (alarm: Alarm) => {
  alarm.status = 'resolved';
  alarm.duration = '刚刚处理';
  selectedAlarm.value = null;
  showToast('告警已确认');
};

const createWorkOrder = (alarm: Alarm) => {
  selectedAlarm.value = null;
  showToast('工单已创建');
};

const submitWorkOrder = () => {
  showToast('工单已提交');
  showCreateModal.value = false;
  // Reset form
  workOrderType.value = 0;
  workOrderDevice.value = '';
  workOrderPriority.value = 'high';
  workOrderDesc.value = '';
};

onMounted(() => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1] as any;
  if (currentPage?.options?.id) {
    stationId.value = currentPage.options.id;
  }
  if (currentPage?.options?.name) {
    // Optionally update routeName if needed, but stationName is computed from ID
    routeName.value = decodeURIComponent(currentPage.options.name);
  }
});
</script>

<style scoped>
.alarms-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
}

/* Filter Bar */
.filter-bar {
  padding: 24rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.filter-scroll {
  white-space: nowrap;
  margin-bottom: 20rpx;
}

.filter-chips {
  display: inline-flex;
  gap: 16rpx;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx 24rpx;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 100rpx;
  font-size: 26rpx;
  color: #64748b;
  white-space: nowrap;
}

.filter-chip.active {
  background: #0f172a;
  border-color: #0f172a;
  color: #fff;
}

.filter-chip.active.critical {
  background: #ef4444;
  border-color: #ef4444;
}

.filter-chip.active.warning {
  background: #f59e0b;
  border-color: #f59e0b;
}

.filter-chip.active.info {
  background: #3b82f6;
  border-color: #3b82f6;
}

.filter-chip .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 32rpx;
}

.status-toggle {
  display: flex;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 16rpx;
  padding: 6rpx;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.toggle-btn {
  flex: 1;
  padding: 16rpx;
  text-align: center;
  font-size: 28rpx;
  color: #64748b;
  border-radius: 12rpx;
  transition: all 0.2s;
}

.toggle-btn.active {
  background: #fff;
  color: #0f172a;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

/* Alarms List */
.alarms-list {
  flex: 1;
  padding: 24rpx;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
}

.alarm-card {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  border-radius: 28rpx;
  border: 1px solid rgba(255, 255, 255, 0.4);
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
}

.alarm-card.critical {
  background: rgba(239, 68, 68, 0.08);
  border-color: rgba(239, 68, 68, 0.2);
}

.alarm-card.warning {
  background: rgba(245, 158, 11, 0.08);
  border-color: rgba(245, 158, 11, 0.2);
}

.alarm-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.alarm-level-badge {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 8rpx 16rpx;
  border-radius: 100rpx;
  font-size: 24rpx;
  font-weight: 600;
}

.alarm-level-badge.critical {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}

.alarm-level-badge.warning {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
}

.alarm-level-badge.info {
  background: rgba(59, 130, 246, 0.15);
  color: #2563eb;
}

.alarm-level-badge.large {
  padding: 12rpx 24rpx;
  font-size: 28rpx;
}

.alarm-level-badge .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 32rpx;
}

.alarm-time {
  font-size: 24rpx;
  color: #94a3b8;
}

.alarm-title {
  display: block;
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8rpx;
}

.alarm-desc {
  display: block;
  font-size: 28rpx;
  color: #475569;
  line-height: 1.5;
  margin-bottom: 20rpx;
}

.alarm-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.alarm-source {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 24rpx;
  color: #64748b;
}

.alarm-source .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 28rpx;
}

.alarm-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.action-btn.primary {
  background: #0f7ae6;
  border-color: #0f7ae6;
}

.action-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
  color: #475569;
}

.action-btn.primary .icon {
  color: #fff;
}

.resolved-badge {
  display: flex;
  align-items: center;
  gap: 6rpx;
  padding: 8rpx 16rpx;
  background: rgba(16, 185, 129, 0.1);
  border-radius: 100rpx;
  font-size: 24rpx;
  color: #10b981;
}

.resolved-badge .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 28rpx;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 120rpx;
  color: #cbd5e1;
  margin-bottom: 24rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #94a3b8;
}

.list-spacer {
  height: 160rpx;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8rpx);
  z-index: 100;
  display: flex;
  align-items: flex-end;
}

.modal-sheet {
  width: 100%;
  max-height: 80%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(24px);
  border-radius: 48rpx 48rpx 0 0;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.sheet-handle {
  display: flex;
  justify-content: center;
  padding: 24rpx 0 8rpx;
}

.handle-bar {
  width: 80rpx;
  height: 8rpx;
  background: #cbd5e1;
  border-radius: 100rpx;
}

.sheet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 32rpx 24rpx;
}

.close-btn {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
  color: #64748b;
}

.sheet-content {
  flex: 1;
  padding: 0 32rpx 32rpx;
}

.detail-title {
  display: block;
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12rpx;
}

.detail-desc {
  display: block;
  font-size: 28rpx;
  color: #475569;
  line-height: 1.6;
  margin-bottom: 32rpx;
}

.detail-section {
  margin-bottom: 32rpx;
}

.section-title {
  display: block;
  font-size: 26rpx;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 2rpx;
  margin-bottom: 16rpx;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.detail-item {
  background: rgba(255, 255, 255, 0.5);
  padding: 20rpx;
  border-radius: 20rpx;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.detail-label {
  display: block;
  font-size: 24rpx;
  color: #94a3b8;
  margin-bottom: 4rpx;
}

.detail-value {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #0f172a;
}

.suggestion-text {
  display: block;
  font-size: 28rpx;
  color: #475569;
  line-height: 1.8;
  white-space: pre-wrap;
  padding: 24rpx;
  background: rgba(59, 130, 246, 0.08);
  border-radius: 20rpx;
  border-left: 6rpx solid #3b82f6;
}

.sheet-footer {
  display: flex;
  gap: 20rpx;
  padding: 24rpx 32rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.footer-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  font-size: 28rpx;
  font-weight: 600;
}

.footer-btn.secondary {
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(0, 0, 0, 0.1);
  color: #475569;
}

.footer-btn.primary {
  background: #0f7ae6;
  color: #fff;
}

.footer-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
}

/* Toast */
.toast {
  position: fixed;
  top: 160rpx;
  left: 50%;
  transform: translateX(-50%);
  z-index: 120;
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 20rpx 32rpx;
  border-radius: 100rpx;
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.15);
}

.toast.success {
  background: #10b981;
  color: #fff;
}

.toast.info {
  background: #1e293b;
  color: #fff;
}

.toast .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
}

/* Icon base */
.icon {
  font-family: 'Material Symbols Outlined';
}

/* Filter Row with Dropdowns */
.filters-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
  flex-wrap: wrap;
}

.filter-dropdown {
  position: relative;
}

.filter-btn {
  display: flex;
  align-items: center;
  gap: 6rpx;
  padding: 12rpx 20rpx;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 100rpx;
  font-size: 26rpx;
  color: #64748b;
  white-space: nowrap;
}

.filter-btn.active {
  background: rgba(16, 185, 129, 0.15);
  border-color: rgba(16, 185, 129, 0.3);
  color: #10b981;
}

.filter-btn .icon {
  font-size: 28rpx;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8rpx;
  min-width: 180rpx;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(24px);
  border-radius: 24rpx;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.12);
  z-index: 100;
  overflow: hidden;
}

.dropdown-menu.dropdown-right {
  left: auto;
  right: 0;
}

.dropdown-item {
  padding: 20rpx 24rpx;
  font-size: 26rpx;
  color: #475569;
}

.dropdown-item.selected {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
  font-weight: 600;
}

.filter-spacer {
  flex: 1;
}

.clear-btn {
  width: 56rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 50%;
}

.clear-btn .icon {
  font-size: 32rpx;
  color: #94a3b8;
}

/* Summary Cards */
.summary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
  padding: 0 24rpx 24rpx;
}

.summary-card {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 24rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.summary-value {
  font-size: 44rpx;
  font-weight: 700;
}

.summary-value.critical { color: #ef4444; }
.summary-value.warning { color: #f59e0b; }
.summary-value.primary { color: #3b82f6; }

.summary-label {
  font-size: 22rpx;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2rpx;
  margin-top: 4rpx;
}

/* FAB Button */
.fab-btn {
  position: fixed;
  bottom: 200rpx;
  right: 32rpx;
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 24rpx 32rpx;
  background: linear-gradient(135deg, #10b981, #059669);
  border-radius: 100rpx;
  box-shadow: 0 16rpx 48rpx rgba(16, 185, 129, 0.35);
  z-index: 50;
}

.fab-btn .icon {
  font-size: 36rpx;
  color: #fff;
}

.fab-btn text:last-child {
  font-size: 28rpx;
  font-weight: 700;
  color: #fff;
}

/* Modal Header */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.modal-title {
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
}

.modal-body {
  padding: 32rpx;
  max-height: 60vh;
}

.modal-footer {
  display: flex;
  gap: 20rpx;
  padding: 24rpx 32rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

/* Form Controls */
.form-group {
  margin-bottom: 28rpx;
}

.form-label {
  display: block;
  font-size: 24rpx;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 2rpx;
  margin-bottom: 12rpx;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 24rpx;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 20rpx;
  font-size: 28rpx;
  color: #0f172a;
  box-sizing: border-box;
}

.form-select {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-select .icon {
  font-size: 32rpx;
  color: #94a3b8;
}

.form-textarea {
  min-height: 200rpx;
  resize: none;
}

.priority-btns {
  display: flex;
  gap: 12rpx;
  background: rgba(255, 255, 255, 0.3);
  padding: 8rpx;
  border-radius: 20rpx;
}

.priority-btn {
  flex: 1;
  padding: 20rpx;
  text-align: center;
  font-size: 28rpx;
  color: #64748b;
  border-radius: 16rpx;
}

.priority-btn.active {
  background: #fff;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.priority-btn.active.high {
  color: #ef4444;
}

.priority-btn.active.medium {
  color: #f59e0b;
}

.priority-btn.active.low {
  color: #10b981;
}
</style>
