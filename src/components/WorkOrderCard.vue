<template>
  <view 
    class="workorder-card" 
    :class="order.status"
    @click="$emit('click', order)"
  >
    <!-- Header -->
    <view class="card-header">
      <view class="order-id-row">
        <text class="order-id">{{ order.id }}</text>
        <view class="type-badge" :class="order.type">
          <text>{{ order.type === 'auto' ? '自动' : '手动' }}</text>
        </view>
      </view>
      <view class="priority-badge" :class="order.priority">
        <text>{{ priorityConfig[order.priority].label }}</text>
      </view>
    </view>

    <!-- Body -->
    <view class="card-body">
      <text class="order-title">{{ order.title }}</text>
      <view class="order-meta">
        <view class="meta-item">
          <Icon name="schedule" />
          <text>{{ formatTime(order.createdAt) }}</text>
        </view>
        <view class="meta-item">
          <Icon name="memory" />
          <text>{{ order.deviceName }}</text>
        </view>
      </view>
    </view>

    <!-- Footer -->
    <view class="card-footer">
      <view class="status-badge" :class="order.status">
        <text>{{ statusConfig[order.status].label }}</text>
      </view>
      
      <!-- Action Buttons -->
      <view class="action-area">
        <view 
          v-if="order.status === 'pending'" 
          class="action-btn confirm-btn"
          @click.stop="handleConfirm"
        >
          <text>确认</text>
        </view>
        <view 
          v-if="order.status === 'pending'" 
          class="action-btn delete-btn"
          @click.stop="$emit('delete', order)"
        >
          <text>删除</text>
        </view>
        <view 
          v-else-if="order.status === 'processing'" 
          class="action-btn complete-btn"
          @click.stop="handleComplete"
        >
          <text>完成</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { WorkOrder } from '@/types/workorder';
import { priorityConfig, statusConfig } from '@/types/workorder';
import Icon from '@/components/Icon.vue';

const props = defineProps<{
  order: WorkOrder;
}>();

const emit = defineEmits<{
  (e: 'click', order: WorkOrder): void;
  (e: 'confirm', order: WorkOrder): void;
  (e: 'complete', order: WorkOrder): void;
  (e: 'delete', order: WorkOrder): void;
}>();

const formatTime = (iso: string): string => {
  const date = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
  
  return `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

const handleConfirm = () => {
  emit('confirm', props.order);
};

const handleComplete = () => {
  emit('complete', props.order);
};
</script>

<style scoped>
.workorder-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-radius: 28rpx;
  border: 1px solid rgba(255, 255, 255, 0.4);
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.workorder-card.pending {
  border-left: 6rpx solid #f59e0b;
}

.workorder-card.processing {
  border-left: 6rpx solid #3b82f6;
}

.workorder-card.completed {
  border-left: 6rpx solid #10b981;
  opacity: 0.85;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16rpx;
}

.order-id-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.order-id {
  font-size: 24rpx;
  font-family: monospace;
  color: #64748b;
}

.type-badge {
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  font-size: 20rpx;
}

.type-badge.auto {
  background: rgba(99, 102, 241, 0.15);
  color: #6366f1;
}

.type-badge.manual {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.priority-badge {
  padding: 6rpx 16rpx;
  border-radius: 100rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.priority-badge.low {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.priority-badge.medium {
  background: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
}

.priority-badge.high {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
}

.priority-badge.urgent {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}

.card-body {
  margin-bottom: 20rpx;
}

.order-title {
  display: block;
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12rpx;
  line-height: 1.4;
}

.order-meta {
  display: flex;
  gap: 24rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6rpx;
  font-size: 24rpx;
  color: #64748b;
}

.meta-item .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 28rpx;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.status-badge {
  padding: 8rpx 20rpx;
  border-radius: 100rpx;
  font-size: 24rpx;
  font-weight: 600;
}

.status-badge.pending {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
}

.status-badge.processing {
  background: rgba(59, 130, 246, 0.15);
  color: #2563eb;
}

.status-badge.completed {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.action-area {
  display: flex;
  gap: 12rpx;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx 24rpx;
  border-radius: 100rpx;
  font-size: 26rpx;
  font-weight: 600;
}

.action-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 32rpx;
}

.confirm-btn {
  background: #3b82f6;
  color: #fff;
}

.complete-btn {
  background: #10b981;
  color: #fff;
}

.delete-btn {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}
</style>
