<template>
  <view class="station-layout">
    <!-- 背景装饰 Blobs -->
    <view class="blob blob-blue"></view>
    <view class="blob blob-purple"></view>
    <view class="blob blob-teal"></view>

    <!-- Header -->
    <view class="header">
      <view class="header-content">
        <view class="back-btn" @click="goBack">
          <Icon name="arrow_back" />
        </view>
        <view class="title-section">
          <text class="title">{{ title }}</text>
          <text class="subtitle">{{ stationName }}</text>
        </view>
        <view class="placeholder"></view>
      </view>
    </view>

    <!-- Content Slot -->
    <view class="content">
      <slot></slot>
    </view>

    <!-- Bottom Tab Bar -->
    <view class="bottom-nav">
      <view class="nav-container">
        <view
          v-for="tab in tabs"
          :key="tab.path"
          class="nav-item"
          :class="{ active: isActive(tab.path) }"
          @click="navigateTo(tab.path)"
        >
          <view v-if="isActive(tab.path)" class="active-indicator"></view>
          <Icon :name="tab.icon" custom-class="nav-icon" :class="{ filled: isActive(tab.path) }" />
          <text class="nav-label" :class="{ 'font-bold': isActive(tab.path) }">{{ tab.label }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Icon from '@/components/Icon.vue';

interface StationLayoutProps {
  title?: string;
  stationId?: string;
  stationName?: string;
}

interface TabItem {
  label: string;
  path: string;
  icon: string;
}

const props = withDefaults(defineProps<StationLayoutProps>(), {
  title: '',
  stationId: '1',
  stationName: '站点 A',
});

const tabs = computed<TabItem[]>(() => [
  { label: '概览', path: `/pages/station/overview?id=${props.stationId}`, icon: 'grid_view' },
  { label: '工单', path: `/pages/station/workorders?id=${props.stationId}`, icon: 'assignment' },
  { label: '分析', path: `/pages/station/analysis?id=${props.stationId}`, icon: 'analytics' },
]);

// 获取当前页面路径
const currentPath = computed(() => {
  const pages = getCurrentPages();
  if (pages.length > 0) {
    const page = pages[pages.length - 1] as any;
    const query = page.options || {};
    const queryStr = Object.keys(query).length > 0
      ? '?' + Object.entries(query).map(([k, v]) => `${k}=${v}`).join('&')
      : '';
    return '/' + page.route + queryStr;
  }
  return '';
});

const isActive = (path: string) => {
  // 简单匹配：比较路径部分
  const currentRoute = currentPath.value.split('?')[0];
  const targetRoute = path.split('?')[0];
  return currentRoute === targetRoute;
};

const goBack = () => {
  uni.navigateBack({
    fail: () => {
      uni.switchTab({ url: '/pages/home/home' });
    },
  });
};

const navigateTo = (path: string) => {
  if (isActive(path)) return;
  uni.redirectTo({ url: path });
};
</script>

<style scoped>
.station-layout {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f8fafc;
  overflow: hidden;
}

/* Background Blobs */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.4;
  z-index: 0;
}

.blob-blue {
  width: 240rpx;
  height: 240rpx;
  background: #60a5fa;
  top: -40rpx;
  right: -40rpx;
}

.blob-purple {
  width: 160rpx;
  height: 160rpx;
  background: #a78bfa;
  top: 50%;
  left: -40rpx;
  animation-delay: 2s;
}

.blob-teal {
  width: 128rpx;
  height: 128rpx;
  background: #5eead4;
  bottom: 160rpx;
  right: 40rpx;
  animation-delay: 4s;
}

/* Header */
.header {
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  z-index: 40;
  padding-top: var(--status-bar-height); /* Safe area for status bar */
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32rpx;
  height: 112rpx;
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
}

.back-btn:active {
  background: rgba(255, 255, 255, 0.8);
}

.icon {
  font-family: 'Material Symbols Outlined';
  font-size: 44rpx;
  color: #475569;
}

.title-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
  line-height: 1;
}

.subtitle {
  font-size: 20rpx;
  font-weight: 500;
  color: #64748b;
  margin-top: 4rpx;
  max-width: 400rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.placeholder {
  width: 80rpx;
  height: 80rpx;
}

/* Content */
.content {
  flex: 1;
  position: relative;
  z-index: 10;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

/* Bottom Nav */
.bottom-nav {
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  z-index: 40;
  padding-bottom: env(safe-area-inset-bottom);
}

.nav-container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 112rpx;
}

.nav-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  gap: 4rpx;
  color: #94a3b8;
  transition: color 0.2s;
}

.nav-item.active {
  color: #0f7ae6;
}

.active-indicator {
  position: absolute;
  top: 0;
  width: 80rpx;
  height: 4rpx;
  background: #0f7ae6;
  border-radius: 0 0 4rpx 4rpx;
}

.nav-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
}

.nav-icon.filled {
  font-variation-settings: 'FILL' 1;
}

.nav-label {
  font-size: 20rpx;
  font-weight: 500;
}

.nav-label.font-bold {
  font-weight: 700;
}
</style>
