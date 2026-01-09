<template>
  <view class="station-header">
    <!-- Header -->
    <view class="header-bar">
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
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Icon from '@/components/Icon.vue';

interface StationHeaderProps {
  title: string;
  stationId?: string;
  stationName?: string;
}

const props = withDefaults(defineProps<StationHeaderProps>(), {
  stationId: '1',
  stationName: '站点 A - 光伏电站 04',
});

const goBack = () => {
  uni.navigateBack({
    fail: () => {
      // 如果没有上一页，则跳转到首页
      uni.switchTab({ url: '/pages/home/home' });
    },
  });
};
</script>

<style scoped>
.station-header {
  position: sticky;
  top: 0;
  z-index: 40;
}

.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32rpx;
  height: 112rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transition: background 0.2s;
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
</style>
