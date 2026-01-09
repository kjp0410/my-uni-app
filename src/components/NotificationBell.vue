<template>
  <view class="notification-bell">
    <!-- Bell Button -->
    <view 
      class="bell-btn" 
      :class="{ disabled: disabled }" 
      @click="handleClick"
    >
      <Icon name="notifications" custom-class="bell-icon" />
      <!-- Badge -->
      <view v-if="unreadCount > 0 && !disabled" class="badge"></view>
    </view>

    <!-- Notification Panel -->
    <view v-if="showPanel" class="panel-overlay" @click="showPanel = false"></view>
    <view v-if="showPanel" class="panel">
      <!-- Header -->
      <view class="panel-header">
        <text class="panel-title">告警通知</text>
        <text class="panel-badge">{{ unreadCount }} 条待处理</text>
      </view>

      <!-- List -->
      <scroll-view class="panel-list" scroll-y :show-scrollbar="false">
        <view
          v-for="alarm in displayAlarms"
          :key="alarm.id"
          class="alarm-item"
          :class="getLevelBg(alarm.level)"
          @click="handleAlarmClick(alarm.id)"
        >
          <view class="alarm-content">
            <view class="level-dot" :class="getLevelColor(alarm.level)"></view>
            <view class="alarm-info">
              <text class="alarm-device">{{ alarm.device }}</text>
              <text class="alarm-message">{{ alarm.message }}</text>
              <text class="alarm-time">{{ alarm.time }}</text>
            </view>
            <Icon name="chevron_right" custom-class="chevron" />
          </view>
        </view>
      </scroll-view>

      <!-- Footer -->
      <view class="panel-footer" @click="handleViewAll">
        <text class="view-all-btn">查看全部告警 →</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Icon from '@/components/Icon.vue';

interface NotificationBellProps {
  stationId?: string;
  alarms?: AlarmItem[];
  disabled?: boolean;
}

interface AlarmItem {
  id: string;
  device: string;
  message: string;
  time: string;
  level: 'critical' | 'warning' | 'info';
  status: string;
}

const props = withDefaults(defineProps<NotificationBellProps>(), {
  stationId: '1',
  alarms: () => [],
  disabled: false,
});

const emit = defineEmits<{
  (e: 'openNotifications'): void;
}>();

const showPanel = ref(false);

const unreadCount = computed(() => {
  return props.alarms.filter((a) => a.status !== 'resolved').length;
});

const displayAlarms = computed(() => {
  return props.alarms.filter((a) => a.status !== 'resolved').slice(0, 5);
});

const handleClick = () => {
  if (props.disabled) {
    uni.showToast({
      title: '请先登录',
      icon: 'none',
      duration: 2000,
    });
    return;
  }
  showPanel.value = !showPanel.value;
  emit('openNotifications');
};

const handleAlarmClick = (alarmId: string) => {
  showPanel.value = false;
  uni.navigateTo({
    url: `/pages/station/alarms?id=${props.stationId}&selectedAlarmId=${alarmId}`,
  });
};

const handleViewAll = () => {
  showPanel.value = false;
  uni.navigateTo({
    url: `/pages/station/alarms?id=${props.stationId}`,
  });
};

const getLevelColor = (level: string) => {
  switch (level) {
    case 'critical':
      return 'dot-critical';
    case 'warning':
      return 'dot-warning';
    default:
      return 'dot-info';
  }
};

const getLevelBg = (level: string) => {
  switch (level) {
    case 'critical':
      return 'bg-critical';
    case 'warning':
      return 'bg-warning';
    default:
      return 'bg-info';
  }
};
</script>

<style scoped>
.notification-bell {
  position: relative;
}

.bell-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  transition: all 0.2s;
}

.bell-btn:active {
  transform: scale(0.95);
}

.bell-icon,
.bell-btn :deep(.uni-icon) {
  font-size: 40rpx;
  color: #64748b;
}

.badge {
  position: absolute;
  top: 12rpx;
  right: 12rpx;
  width: 16rpx;
  height: 16rpx;
  background: #ef4444;
  border-radius: 50%;
  border: 2px solid #fff;
}

.bell-btn.disabled {
  opacity: 0.5;
}

.bell-btn.disabled .bell-icon {
  color: #94a3b8;
}

/* Panel Overlay */
.panel-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
}

/* Panel */
.panel {
  position: absolute;
  right: 0;
  top: 112rpx;
  width: 640rpx;
  max-height: 768rpx;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(24px);
  border-radius: 48rpx;
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(0, 0, 0, 0.05);
  overflow: hidden;
  z-index: 50;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx 40rpx;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.panel-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
}

.panel-badge {
  font-size: 24rpx;
  font-weight: 500;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  padding: 4rpx 16rpx;
  border-radius: 100rpx;
}

.panel-list {
  max-height: 576rpx;
}

.alarm-item {
  padding: 32rpx 40rpx;
  border-bottom: 1px solid rgba(0, 0, 0, 0.03);
  transition: background 0.2s;
}

.alarm-item:active {
  transform: scale(0.98);
}

.alarm-content {
  display: flex;
  align-items: flex-start;
  gap: 24rpx;
}

.level-dot {
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
  margin-top: 8rpx;
  flex-shrink: 0;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.dot-critical {
  background: #ef4444;
}

.dot-warning {
  background: #f59e0b;
}

.dot-info {
  background: #3b82f6;
}

.alarm-info {
  flex: 1;
  min-width: 0;
}

.alarm-device {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #0f172a;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.alarm-message {
  display: block;
  font-size: 24rpx;
  color: #475569;
  margin-top: 8rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.alarm-time {
  display: block;
  font-size: 20rpx;
  color: #94a3b8;
  margin-top: 12rpx;
  font-weight: 500;
}

.chevron {
  font-family: 'Material Symbols Outlined';
  font-size: 32rpx;
  color: #94a3b8;
}

/* Background colors based on level */
.bg-critical {
  background: rgba(239, 68, 68, 0.05);
}

.bg-warning {
  background: rgba(245, 158, 11, 0.05);
}

.bg-info {
  background: rgba(59, 130, 246, 0.05);
}

.panel-footer {
  padding: 24rpx 40rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  background: rgba(255, 255, 255, 0.5);
}

.view-all-btn {
  display: block;
  text-align: center;
  font-size: 28rpx;
  font-weight: 600;
  color: #0f7ae6;
}
</style>
