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
  id: string;
  label: string;
  path: string;
}

const props = withDefaults(defineProps<StationLayoutProps>(), {
  title: '',
  stationId: '1',
  stationName: '站点 A',
});

const tabs = computed<TabItem[]>(() => [
  { id: 'overview', label: '概览', path: `/pages/station/overview?id=${props.stationId}` },
  { id: 'workorders', label: '工单', path: `/pages/station/workorders?id=${props.stationId}` },
  { id: 'analysis', label: '分析', path: `/pages/station/analysis?id=${props.stationId}` },
]);

const getNavIcon = (id: string, active: boolean) => {
  const color = active ? '%230f7ae6' : '%2394a3b8';
  
  if (id === 'overview') {
    return `data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24' viewBox='0 -960 960 960' width='24' fill='${color}'%3E%3Cpath d='M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm40-280h160v-160H240v160Zm240 0h240v-160H480v160ZM240-240h160v-160H240v160Zm240 0h240v-160H480v160Z'/%3E%3C/svg%3E`;
  }
  if (id === 'workorders') {
    return `data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24' viewBox='0 -960 960 960' width='24' fill='${color}'%3E%3Cpath d='M320-240h400v-80H320v80Zm0-160h400v-80H320v80Zm0-160h400v-80H320v80ZM240-240q-17 0-28.5-11.5T200-280q0-17 11.5-28.5T240-320q17 0 28.5 11.5T280-280q0 17-11.5 28.5T240-240Zm0-160q-17 0-28.5-11.5T200-440q0-17 11.5-28.5T240-480q17 0 28.5 11.5T280-440q0 17-11.5 28.5T240-400Zm0-160q-17 0-28.5-11.5T200-600q0-17 11.5-28.5T240-640q17 0 28.5 11.5T280-600q0 17-11.5 28.5T240-560Z'/%3E%3C/svg%3E`;
  }
  if (id === 'analysis') {
    return `data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24' viewBox='0 -960 960 960' width='24' fill='${color}'%3E%3Cpath d='M280-280h80v-200h-80v200Zm160 0h80v-400h-80v400Zm160 0h80v-280h-80v280ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z'/%3E%3C/svg%3E`;
  }
  return '';
};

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
  height: 100rpx;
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
  width: 56rpx;
  height: 6rpx;
  background: #0f7ae6;
  border-radius: 0 0 6rpx 6rpx;
}

.nav-label {
  font-size: 28rpx;
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-label.font-bold {
  font-weight: 600;
  font-size: 30rpx;
}
</style>
