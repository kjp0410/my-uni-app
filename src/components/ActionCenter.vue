<template>
  <view class="action-center-wrapper">
    <!-- Notification Bell with Badge -->
    <view class="notification-trigger" @click.stop="togglePopup">
      <view class="icon-wrapper">
        <Icon name="notifications" :class="{ 'has-unread': unhandledCount > 0 }" />
      </view>
      <view v-if="unhandledCount > 0" class="badge">
        <text>{{ unhandledCount > 99 ? '99+' : unhandledCount }}</text>
      </view>
    </view>

    <!-- Popup -->
    <view 
      v-if="isOpen" 
      class="popup-overlay" 
      @click="isOpen = false"
    >
      <view class="popup-content" @click.stop>
        <!-- Header -->
        <view class="popup-header">
          <text class="popup-title">告警通知</text>
          <view class="header-right">
            <view v-if="unhandledCount > 0" class="count-tag">
              <text>{{ unhandledCount }} 条待处理</text>
            </view>
          </view>
        </view>

        <!-- List -->
        <scroll-view class="notification-list" scroll-y :show-scrollbar="false">
          <view 
            v-for="order in recentUnhandledOrders" 
            :key="order.id" 
            class="notification-card"
            @click="handleOrderClick(order)"
          >
            <!-- Status Sidebar -->
            <view class="card-sidebar" :class="order.priority"></view>
            
            <view class="card-body">
              <view class="card-row-top">
                <view class="source-tag" :class="order.type">
                  <Icon :name="order.type === 'auto' ? 'smart_toy' : 'person'" />
                </view>
                <text class="order-id">{{ order.id }}</text>
              </view>
              
              <view class="card-row-main">
                <text class="station-name">{{ order.stationName || '未知站点' }}</text>
                <text class="order-desc">{{ order.description }}</text>
              </view>
              
              <view class="card-row-bottom">
                <view class="status-tags">
                  <view class="mini-tag status" :class="order.status">
                    <text>{{ statusLabels[order.status] }}</text>
                  </view>
                  <view class="mini-tag priority" :class="order.priority">
                    <text>{{ priorityLabels[order.priority] }}</text>
                  </view>
                </view>
                <text class="time-ago">{{ formatTimeAgo(order.createdAt) }}</text>
              </view>
            </view>
            
            <Icon name="chevron_right" custom-class="arrow-icon" />
          </view>

          <!-- Empty State -->
          <view v-if="recentUnhandledOrders.length === 0" class="empty-state">
            <Icon name="notifications_off" custom-class="empty-icon" />
            <text>暂无待处理工单</text>
          </view>
        </scroll-view>
        
        <!-- No "View All" button as requested -->
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Icon from '@/components/Icon.vue';
import { useWorkOrder } from '@/composables/useWorkOrder';
import type { WorkOrder, WorkOrderPriority, WorkOrderStatus } from '@/types/workorder';
import { navigateWithAuth } from '@/utils/authNav';

const { workOrders } = useWorkOrder();
const isOpen = ref(false);

const togglePopup = () => {
  isOpen.value = !isOpen.value;
};

// Logic: Unhandled = pending or processing
const unhandledOrders = computed(() => {
  return workOrders.value.filter(w => w.status === 'pending' || w.status === 'processing');
});

const unhandledCount = computed(() => unhandledOrders.value.length);

const recentUnhandledOrders = computed(() => {
  // Sort by priority (urgent/high first) then date, take top 10
  const priorityWeight: Record<WorkOrderPriority, number> = { urgent: 4, high: 3, medium: 2, low: 1 };
  
  return [...unhandledOrders.value]
    .sort((a, b) => {
      const pDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
      if (pDiff !== 0) return pDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    })
    .slice(0, 10);
});

const priorityLabels: Record<WorkOrderPriority, string> = {
  low: '低优先级', medium: '中优先级', high: '高优先级', urgent: '紧急'
};

const statusLabels: Record<WorkOrderStatus, string> = {
  pending: '待确认', processing: '处理中', completed: '已处理', cancelled: '已取消'
};

const handleOrderClick = (order: WorkOrder) => {
  isOpen.value = false;
  
  // Use order's station info, default to '1' if missing (though mock data updates fixed this)
  const stationId = order.stationId || '1'; 
  const stationName = encodeURIComponent(order.stationName || '未知站点');
  
  // Navigate and Open Order
  navigateWithAuth(`/pages/station/workorders?id=${stationId}&name=${stationName}&openOrder=${order.id}`);
};

const formatTimeAgo = (iso: string) => {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  if (diffDays < 7) return `${diffDays}天前`;
  return `${date.getMonth() + 1}/${date.getDate()}`;
};
</script>

<style scoped>
.action-center-wrapper {
  position: relative;
  z-index: 100;
}

/* Trigger */
.notification-trigger {
  position: relative;
  width: 80rpx;
  height: 80rpx;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.icon-wrapper .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 44rpx;
  color: #64748B;
  transition: color 0.3s;
}

.icon-wrapper .icon.has-unread {
  color: #0F172A; /* Darker when active */
  animation: bellShake 2s infinite;
}

.badge {
  position: absolute;
  top: -4rpx;
  right: -4rpx;
  background: #EF4444;
  color: white;
  font-size: 20rpx;
  font-weight: 700;
  min-width: 32rpx;
  height: 32rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6rpx;
  border: 2rpx solid #fff;
}

/* Popup */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: transparent; /* No dimming for drop-down feel, or minimal */
  z-index: 999;
}

.popup-content {
  position: absolute;
  top: 180rpx; /* Below header */
  right: 32rpx;
  width: 640rpx;
  max-width: 90vw;
  background: #fff;
  border-radius: 32rpx;
  box-shadow: 0 20rpx 60rpx rgba(15, 23, 42, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(0,0,0,0.05);
  animation: slideIn 0.2s ease-out;
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
  border-bottom: 1px solid #F1F5F9;
  background: #fff;
}

.popup-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #0F172A;
}

.count-tag {
  background: #FEE2E2;
  color: #EF4444;
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 100rpx;
  font-weight: 600;
}

/* Notification List */
.notification-list {
  max-height: 70vh;
  background: #F8FAFC;
}

.notification-card {
  position: relative;
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #fff;
  margin-bottom: 2rpx; /* Separator line effect */
  transition: background 0.2s;
}

.notification-card:active {
  background: #F1F5F9;
}

.card-sidebar {
  width: 8rpx;
  height: 80rpx;
  border-radius: 4rpx;
  margin-right: 24rpx;
}
.card-sidebar.urgent { background: #EF4444; }
.card-sidebar.high { background: #F59E0B; }
.card-sidebar.medium { background: #3B82F6; }
.card-sidebar.low { background: #10B981; }

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.card-row-top {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.source-tag {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36rpx;
  height: 36rpx;
  border-radius: 8rpx;
}
.source-tag.auto { background: #EEF2FF; color: #6366F1; }
.source-tag.manual { background: #ECFDF5; color: #10B981; }
.source-tag :deep(.icon) { font-size: 24rpx; }

.order-id {
  font-size: 24rpx;
  color: #64748B;
  font-family: monospace;
}

.card-row-main {
  display: flex;
  flex-direction: column;
}

.station-name {
  font-size: 24rpx;
  color: #94A3B8;
  margin-bottom: 4rpx;
}

.order-desc {
  font-size: 28rpx;
  font-weight: 600;
  color: #0F172A;
  line-height: 1.4;
}

.card-row-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8rpx;
}

.status-tags {
  display: flex;
  gap: 8rpx;
}

.mini-tag {
  font-size: 20rpx;
  padding: 2rpx 10rpx;
  border-radius: 8rpx;
  font-weight: 500;
}
.mini-tag.status.pending { background: #FFFBEB; color: #D97706; }
.mini-tag.status.processing { background: #EFF6FF; color: #3B82F6; }
.mini-tag.priority.urgent { color: #EF4444; }
.mini-tag.priority.high { color: #F59E0B; }

.time-ago {
  font-size: 22rpx;
  color: #94A3B8;
}

.arrow-icon {
  color: #cbd5e1;
  margin-left: 16rpx;
  font-size: 40rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
  color: #94A3B8;
}
.empty-icon { font-size: 80rpx; margin-bottom: 16rpx; opacity: 0.5; }

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-20rpx); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes bellShake {
  0%, 100% { transform: rotate(0); }
  10% { transform: rotate(15deg); }
  20% { transform: rotate(-15deg); }
  30% { transform: rotate(10deg); }
  40% { transform: rotate(-10deg); }
  50% { transform: rotate(0); }
}
</style>
