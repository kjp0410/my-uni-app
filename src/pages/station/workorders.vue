<template>
  <StationLayout :stationId="stationId" :stationName="stationName">
    <view class="workorders-page" @click="closeAllDialogs">
      <!-- Tab Bar -->
      <view class="tab-bar">
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'all' }"
          @click="activeTab = 'all'"
        >
          <text>全部</text>
          <view class="tab-count">{{ stationStats.total }}</view>
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'pending' }"
          @click="activeTab = 'pending'"
        >
          <text>待确认</text>
          <view class="tab-count pending">{{ stationStats.pending }}</view>
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'processing' }"
          @click="activeTab = 'processing'"
        >
          <text>处理中</text>
          <view class="tab-count processing">{{ stationStats.processing }}</view>
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'completed' }"
          @click="activeTab = 'completed'"
        >
          <text>已处理</text>
          <view class="tab-count completed">{{ stationStats.completed }}</view>
        </view>
      </view>

      <!-- Work Order List -->
      <scroll-view class="order-list" scroll-y :show-scrollbar="false">
        <WorkOrderCard
          v-for="order in filteredOrders"
          :key="order.id"
          :order="order"
          @click="showOrderDetail"
          @confirm="handleConfirmClick"
          @complete="handleCompleteClick"
          @delete="handleDeleteClick"
        />

        <view v-if="filteredOrders.length === 0" class="empty-state">
          <Icon name="assignment" custom-class="empty-icon" />
          <text class="empty-text">暂无工单</text>
        </view>

        <view class="list-spacer"></view>
      </scroll-view>

      <!-- FAB Create Button -->
      <view class="fab-btn" @click.stop="showCreateModal = true">
        <Icon name="add" />
        <text>创建工单</text>
      </view>
    </view>
  </StationLayout>

  <!-- Modals moved outside StationLayout for proper z-index -->
  <!-- Confirm Dialog -->
  <view v-if="confirmDialog.show" class="dialog-overlay" @click.stop="confirmDialog.show = false">
    <view class="dialog-box" @click.stop>
      <text class="dialog-title">确认接受此工单？</text>
      <text class="dialog-desc">确认后工单将转为"处理中"状态</text>
      <view class="dialog-actions">
        <view class="dialog-btn cancel" @click="confirmDialog.show = false">
          <text>取消</text>
        </view>
        <view class="dialog-btn confirm" @click="doConfirm">
          <text>确定</text>
        </view>
      </view>
    </view>
  </view>

  <!-- Complete Dialog -->
  <view v-if="completeDialog.show" class="dialog-overlay" @click.stop="completeDialog.show = false">
    <view class="dialog-box large" @click.stop>
      <text class="dialog-title">完成工单</text>
      <view class="form-group">
        <text class="form-label">处理结果</text>
        <textarea 
          class="form-textarea" 
          placeholder="请填写处理结果..."
          v-model="completeDialog.note"
          :maxlength="500"
        ></textarea>
      </view>
      <view class="dialog-actions">
        <view class="dialog-btn cancel" @click="completeDialog.show = false">
          <text>取消</text>
        </view>
        <view class="dialog-btn complete" @click="doComplete">
          <text>提交</text>
        </view>
      </view>
    </view>
  </view>

  <!-- Delete Dialog -->
  <view v-if="deleteDialog.show" class="dialog-overlay" @click.stop="deleteDialog.show = false">
    <view class="dialog-box large" @click.stop>
      <text class="dialog-title">删除工单</text>
      <text class="dialog-desc warning">删除后将无法恢复，请谨慎操作。</text>
      <view class="form-group">
        <text class="form-label">删除原因 *</text>
        <textarea 
          class="form-textarea" 
          placeholder="请输入删除原因..."
          v-model="deleteDialog.reason"
          :maxlength="200"
        ></textarea>
      </view>
      <view class="dialog-actions">
        <view class="dialog-btn cancel" @click="deleteDialog.show = false">
          <text>取消</text>
        </view>
        <view class="dialog-btn delete" @click="doDelete">
          <text>确认删除</text>
        </view>
      </view>
    </view>
  </view>

  <!-- Create Work Order Modal -->
  <view v-if="showCreateModal" class="modal-overlay" @click.stop="showCreateModal = false">
    <view class="modal-sheet" @click.stop>
      <view class="modal-header">
        <text class="modal-title">创建工单</text>
        <view class="close-btn" @click="showCreateModal = false">
          <Icon name="close" />
        </view>
      </view>
      <scroll-view class="modal-body" scroll-y :show-scrollbar="false">
        <view class="form-group">
          <text class="form-label">工单标题 *</text>
          <input class="form-input" type="text" placeholder="请输入工单标题" v-model="createForm.title" />
        </view>
        <view class="form-group">
          <text class="form-label">问题描述 *</text>
          <textarea class="form-textarea" placeholder="请描述问题详情..." v-model="createForm.description" :maxlength="500"></textarea>
        </view>
        <view class="form-group">
          <text class="form-label">关联设备</text>
          <input class="form-input" type="text" placeholder="设备名称（选填）" v-model="createForm.deviceName" />
        </view>
        <view class="form-group">
          <text class="form-label">优先级</text>
          <view class="priority-btns">
            <view 
              v-for="p in priorities" 
              :key="p.value"
              class="priority-btn"
              :class="{ active: createForm.priority === p.value, [p.value]: true }"
              @click="createForm.priority = p.value"
            >
              <text>{{ p.label }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
      <view class="modal-footer">
        <view class="footer-btn secondary" @click="showCreateModal = false">
          <text>取消</text>
        </view>
        <view class="footer-btn primary" @click="submitCreate">
          <text>提交工单</text>
        </view>
      </view>
    </view>
  </view>

  <!-- Order Detail Modal -->
  <view v-if="selectedOrder" class="modal-overlay" @click.stop="selectedOrder = null">
    <view class="modal-sheet detail-sheet" @click.stop>
      <view class="sheet-handle" @click="selectedOrder = null">
        <view class="handle-bar"></view>
      </view>
      <view class="detail-header">
        <view class="detail-id-row">
          <text class="detail-id">{{ selectedOrder.id }}</text>
          <view class="type-badge" :class="selectedOrder.type">
            <text>{{ selectedOrder.type === 'auto' ? '自动' : '手动' }}</text>
          </view>
        </view>
        <view class="close-btn" @click="selectedOrder = null">
          <Icon name="close" />
        </view>
      </view>
      <scroll-view class="detail-body" scroll-y :show-scrollbar="false">
        <text class="detail-title">{{ selectedOrder.title }}</text>
        <text class="detail-desc">{{ selectedOrder.description }}</text>

        <view class="detail-section">
          <text class="section-title">工单信息</text>
          <view class="info-grid">
            <view class="info-item">
              <text class="info-label">设备</text>
              <text class="info-value">{{ selectedOrder.deviceName }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">优先级</text>
              <text class="info-value" :class="selectedOrder.priority">{{ priorityLabels[selectedOrder.priority] }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">状态</text>
              <text class="info-value" :class="selectedOrder.status">{{ statusLabels[selectedOrder.status] }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">创建时间</text>
              <text class="info-value">{{ formatDateTime(selectedOrder.createdAt) }}</text>
            </view>
            <view v-if="selectedOrder.confirmedAt" class="info-item">
              <text class="info-label">确认时间</text>
              <text class="info-value">{{ formatDateTime(selectedOrder.confirmedAt) }}</text>
            </view>
            <view v-if="selectedOrder.completedAt" class="info-item">
              <text class="info-label">完成时间</text>
              <text class="info-value">{{ formatDateTime(selectedOrder.completedAt) }}</text>
            </view>
          </view>
        </view>

        <view v-if="selectedOrder.completionNote" class="detail-section">
          <text class="section-title">处理结果</text>
          <text class="completion-note">{{ selectedOrder.completionNote }}</text>
        </view>
      </scroll-view>

      <view v-if="selectedOrder.status !== 'completed'" class="detail-footer">
        <view 
          v-if="selectedOrder.status === 'pending'" 
          class="footer-btn primary"
          @click="handleConfirmClick(selectedOrder)"
        >
          <text>确认工单</text>
        </view>
        <view 
          v-if="selectedOrder.status === 'pending'" 
          class="footer-btn delete" 
          @click="handleDeleteClick(selectedOrder)"
        >
          <Icon name="delete" />
          <text>删除</text>
        </view>
        <view 
          v-else-if="selectedOrder.status === 'processing'" 
          class="footer-btn complete"
          @click="handleCompleteClick(selectedOrder)"
        >
          <text>完成工单</text>
        </view>
      </view>
    </view>
  </view>

  <!-- Toast -->
  <view v-if="toast" class="toast success">
    <Icon name="check_circle" />
    <text>{{ toast }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import StationLayout from '@/components/StationLayout.vue';
import WorkOrderCard from '@/components/WorkOrderCard.vue';
import { useStationData } from '@/composables/useStationConfig';
import { useWorkOrder } from '@/composables/useWorkOrder';
import type { WorkOrder, WorkOrderStatus, WorkOrderPriority } from '@/types/workorder';
import Icon from '@/components/Icon.vue';

const stationId = ref('1');
const { stationName } = useStationData(stationId);

const { 
  workOrders, 
  stats, 
  createWorkOrder, 
  confirmWorkOrder, 
  completeWorkOrder,
  deleteWorkOrder
} = useWorkOrder();

// Tab state
const activeTab = ref<'all' | WorkOrderStatus>('all');

// 过滤当前站点的工单
const stationOrders = computed(() => {
  return workOrders.value.filter(o => o.stationId === stationId.value);
});

// 当前站点的统计
const stationStats = computed(() => ({
  total: stationOrders.value.length,
  pending: stationOrders.value.filter(w => w.status === 'pending').length,
  processing: stationOrders.value.filter(w => w.status === 'processing').length,
  completed: stationOrders.value.filter(w => w.status === 'completed').length
}));

// 按状态过滤（基于当前站点工单）
const filteredOrders = computed(() => {
  if (activeTab.value === 'all') return stationOrders.value;
  return stationOrders.value.filter(o => o.status === activeTab.value);
});

// Labels
const priorityLabels: Record<WorkOrderPriority, string> = {
  low: '低', medium: '中', high: '高', urgent: '紧急'
};
const statusLabels: Record<WorkOrderStatus, string> = {
  pending: '待确认', processing: '处理中', completed: '已处理', cancelled: '已取消'
};

// Dialogs
const confirmDialog = ref({ show: false, orderId: '' });
const completeDialog = ref({ show: false, orderId: '', note: '' });
const deleteDialog = ref({ show: false, orderId: '', reason: '' }); // New delete state
const showCreateModal = ref(false);
const selectedOrder = ref<WorkOrder | null>(null);
const toast = ref<string | null>(null);

// Create form
const createForm = ref({
  title: '',
  description: '',
  deviceName: '',
  priority: 'medium' as WorkOrderPriority
});

const priorities: { value: WorkOrderPriority; label: string }[] = [
  { value: 'low', label: '低' },
  { value: 'medium', label: '中' },
  { value: 'high', label: '高' },
  { value: 'urgent', label: '紧急' }
];

// Methods
const closeAllDialogs = () => {
  confirmDialog.value.show = false;
  completeDialog.value.show = false;
  deleteDialog.value.show = false;
};

const showToast = (msg: string) => {
  toast.value = msg;
  setTimeout(() => { toast.value = null; }, 2000);
};

const showOrderDetail = (order: WorkOrder) => {
  selectedOrder.value = order;
};

const handleConfirmClick = (order: WorkOrder) => {
  confirmDialog.value = { show: true, orderId: order.id };
};

const handleCompleteClick = (order: WorkOrder) => {
  completeDialog.value = { show: true, orderId: order.id, note: '' };
};

const doConfirm = () => {
  if (confirmWorkOrder(confirmDialog.value.orderId)) {
    showToast('工单已确认');
  }
  confirmDialog.value.show = false;
  selectedOrder.value = null;
};

const doComplete = () => {
  if (completeWorkOrder(completeDialog.value.orderId, completeDialog.value.note)) {
    showToast('工单已完成');
  }
  completeDialog.value.show = false;
  selectedOrder.value = null;
};

const handleDeleteClick = (order: WorkOrder) => {
  deleteDialog.value = { show: true, orderId: order.id, reason: '' };
};

const doDelete = () => {
  if (!deleteDialog.value.reason) {
    uni.showToast({ title: '请输入删除原因', icon: 'none' });
    return;
  }
  if (deleteWorkOrder(deleteDialog.value.orderId, deleteDialog.value.reason)) {
    showToast('工单已删除');
  }
  deleteDialog.value.show = false;
  selectedOrder.value = null;
};

const submitCreate = () => {
  if (!createForm.value.title || !createForm.value.description) {
    uni.showToast({ title: '请填写必填项', icon: 'none' });
    return;
  }
  createWorkOrder({
    title: createForm.value.title,
    description: createForm.value.description,
    deviceName: createForm.value.deviceName || '未指定设备',
    priority: createForm.value.priority,
    type: 'manual',
    stationId: stationId.value,
    stationName: stationName.value
  });
  showCreateModal.value = false;
  showToast('工单已创建');
  // Reset form
  createForm.value = { title: '', description: '', deviceName: '', priority: 'medium' };
};

const formatDateTime = (iso: string): string => {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

// 使用 onLoad 获取页面参数（uni-app 推荐方式）
onLoad((options) => {
  if (options?.id) {
    stationId.value = options.id;
  }
  // Auto-open order if param exists
  if (options?.openOrder) {
    const orderId = options.openOrder;
    setTimeout(() => {
      const targetOrder = stationOrders.value.find(w => w.id === orderId);
      if (targetOrder) {
        showOrderDetail(targetOrder);
      }
    }, 100);
  }
});
</script>

<style scoped>
.workorders-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
}

/* Tab Bar */
.tab-bar {
  display: flex;
  padding: 16rpx 24rpx;
  gap: 12rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 16rpx;
  border-radius: 16rpx;
  font-size: 26rpx;
  color: #64748b;
  background: rgba(255, 255, 255, 0.5);
}

.tab-item.active {
  background: #0f172a;
  color: #fff;
}

.tab-count {
  padding: 2rpx 12rpx;
  border-radius: 100rpx;
  font-size: 22rpx;
  font-weight: 600;
  background: rgba(0, 0, 0, 0.08);
}

.tab-item.active .tab-count {
  background: rgba(255, 255, 255, 0.2);
}

.tab-count.pending { color: #f59e0b; }
.tab-count.processing { color: #3b82f6; }
.tab-count.completed { color: #10b981; }

/* Order List */
.order-list {
  flex: 1;
  padding: 24rpx;
  box-sizing: border-box;
}

.list-spacer { height: 200rpx; }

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

/* FAB */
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
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
  color: #fff;
}

.fab-btn text:last-child {
  font-size: 28rpx;
  font-weight: 700;
  color: #fff;
}

/* Dialog */
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 140rpx; /* Leave space for bottom nav */
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 10001; /* Higher than modal-overlay to show above detail sheet */
  display: flex;
  align-items: center;
  justify-content: center;
}

.dialog-box {
  width: 80%;
  max-width: 600rpx;
  background: #fff;
  border-radius: 32rpx;
  padding: 40rpx;
  text-align: center;
}

.dialog-box.large {
  width: 90%;
  max-width: 700rpx;
  text-align: left;
}

.dialog-title {
  display: block;
  font-size: 34rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12rpx;
}

.dialog-desc {
  display: block;
  font-size: 28rpx;
  color: #64748b;
  margin-bottom: 32rpx;
}

.dialog-actions {
  display: flex;
  gap: 20rpx;
  margin-top: 32rpx;
}

.dialog-btn {
  flex: 1;
  padding: 24rpx;
  border-radius: 20rpx;
  font-size: 28rpx;
  font-weight: 600;
  text-align: center;
}

.dialog-btn.cancel {
  background: rgba(0, 0, 0, 0.05);
  color: #64748b;
}

.dialog-btn.confirm {
  background: #3b82f6;
  color: #fff;
}

.dialog-desc.warning { color: #ef4444; }

.dialog-btn.complete {
  background: #10b981;
  color: #fff;
}

.dialog-btn.delete {
  background: #ef4444;
  color: #fff;
}


/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 140rpx; /* Leave space for bottom nav */
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8rpx);
  z-index: 9999;
  display: flex;
  align-items: flex-end;
}

.modal-sheet {
  width: 100%;
  max-height: 100%;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(24px);
  border-radius: 48rpx 48rpx 0 0;
  display: flex;
  flex-direction: column;
}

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

.modal-body {
  padding: 32rpx;
  flex: 1;
}

.modal-footer {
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
  background: #3b82f6;
  color: #fff;
}

.footer-btn.complete {
  background: #10b981;
  color: #fff;
}

.footer-btn.delete {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.footer-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
}

/* Form */
.form-group { margin-bottom: 28rpx; }

.form-label {
  display: block;
  font-size: 24rpx;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 2rpx;
  margin-bottom: 12rpx;
}

.form-input, .form-textarea {
  width: 100%;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 20rpx;
  font-size: 28rpx;
  color: #0f172a;
  box-sizing: border-box;
}

.form-input {
  height: 96rpx;
  padding: 0 24rpx;
}

.form-textarea {
  padding: 24rpx;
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

.priority-btn.active.low { color: #10b981; }
.priority-btn.active.medium { color: #3b82f6; }
.priority-btn.active.high { color: #f59e0b; }
.priority-btn.active.urgent { color: #ef4444; }

/* Detail Sheet */
.detail-sheet { max-height: 90%; }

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

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 32rpx 24rpx;
}

.detail-id-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.detail-id {
  font-size: 28rpx;
  font-family: monospace;
  color: #64748b;
}

.type-badge {
  padding: 6rpx 16rpx;
  border-radius: 12rpx;
  font-size: 22rpx;
}

.type-badge.auto {
  background: rgba(99, 102, 241, 0.15);
  color: #6366f1;
}

.type-badge.manual {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.detail-body {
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

.detail-section { margin-bottom: 32rpx; }

.section-title {
  display: block;
  font-size: 26rpx;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 2rpx;
  margin-bottom: 16rpx;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
}

.info-item {
  background: rgba(255, 255, 255, 0.5);
  padding: 20rpx;
  border-radius: 20rpx;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.info-label {
  display: block;
  font-size: 24rpx;
  color: #94a3b8;
  margin-bottom: 4rpx;
}

.info-value {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #0f172a;
}

.info-value.low { color: #10b981; }
.info-value.medium { color: #3b82f6; }
.info-value.high { color: #f59e0b; }
.info-value.urgent { color: #ef4444; }
.info-value.pending { color: #d97706; }
.info-value.processing { color: #2563eb; }
.info-value.completed { color: #16a34a; }

.completion-note {
  display: block;
  font-size: 28rpx;
  color: #475569;
  line-height: 1.8;
  padding: 24rpx;
  background: rgba(16, 185, 129, 0.08);
  border-radius: 20rpx;
  border-left: 6rpx solid #10b981;
}

.detail-footer {
  padding: 24rpx 32rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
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
  background: #10b981;
  color: #fff;
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.15);
}

.toast .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
}

.icon {
  font-family: 'Material Symbols Outlined';
}
</style>
