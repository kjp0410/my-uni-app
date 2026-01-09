<template>
  <view class="bottom-nav">
    <view class="nav-container">
      <view
        v-for="item in navItems"
        :key="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
        @click="navigateTo(item.path)"
      >
        <view v-if="isActive(item.path)" class="active-indicator"></view>
        <text class="nav-icon" :class="{ filled: isActive(item.path) }">{{ item.icon }}</text>
        <text class="nav-label" :class="{ 'font-bold': isActive(item.path) }">{{ item.label }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface NavItem {
  path: string;
  icon: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/pages/home/home', icon: 'home', label: '首页' },
  { path: '/pages/me/me', icon: 'person', label: '我的' },
];

// 获取当前页面路径
const currentPath = computed(() => {
  const pages = getCurrentPages();
  if (pages.length > 0) {
    return '/' + pages[pages.length - 1].route;
  }
  return '/pages/home/home';
});

const isActive = (path: string) => currentPath.value === path;

const navigateTo = (path: string) => {
  if (currentPath.value === path) return;
  uni.switchTab({ url: path });
};
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  z-index: 50;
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
  transition: transform 0.2s;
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
