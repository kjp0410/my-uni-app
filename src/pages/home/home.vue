<template>
  <view class="home-page">
    <!-- 背景装饰 Blobs -->
    <view class="blob blob-blue"></view>
    <view class="blob blob-purple"></view>
    <view class="blob blob-teal"></view>

    <!-- Main Content -->
    <view class="main-content" :style="{ paddingTop: safeAreaTop + 'px' }">
      <!-- Header: Login Status + Notifications -->
      <view class="header">
        <!-- 未登录状态 -->
        <view v-if="!userStore.isLoggedIn" class="login-trigger" @click="handleShowLogin">
          <view class="login-icon-wrapper">
            <Icon name="person" />
          </view>
          <text class="login-text">登录</text>
        </view>

        <!-- 已登录状态 -->
        <view v-else class="user-section" @click="goToProfile">
          <image 
            class="user-avatar" 
            :src="userStore.userInfo?.avatar || '/static/avatar/default.png'" 
            mode="aspectFill" 
          />
          <view class="user-info">
            <text class="user-name">{{ userStore.userInfo?.name || '用户' }}</text>
            <text class="user-role">站点管理员</text>
          </view>
        </view>

        <view class="header-actions">
          <ActionCenter />
        </view>
      </view>

      <!-- Search Bar & Filter -->
      <view class="search-section">
        <view class="search-input-wrapper">
          <input
            class="search-input"
            placeholder="查找电站、ID 或位置..."
            placeholder-class="placeholder-text"
            v-model="searchQuery"
            @input="handleSearch"
          />
        </view>
        <view class="filter-btn" @click="showLocationPicker = true">
          <Icon name="tune" />
        </view>
      </view>

      <!-- Selected Location Tags -->
      <view v-if="selectedLocation?.province" class="location-tags">
        <view class="location-tag">
          <text>
            {{ selectedLocation.province.name }}
            {{ selectedLocation.city ? ` / ${selectedLocation.city.name}` : '' }}
            {{ selectedLocation.district ? ` / ${selectedLocation.district.name}` : '' }}
          </text>
          <view class="tag-close" @click="handleRemoveLocation">
            <Icon name="close" />
          </view>
        </view>
      </view>

      <!-- Status Filter Chips -->
      <scroll-view class="filter-chips" scroll-x :show-scrollbar="false">
        <view class="chips-wrapper">
          <view
            v-for="chip in filterChips"
            :key="chip.key"
            class="chip"
            :class="[statusFilter === chip.key ? chip.activeClass : 'chip-inactive']"
            @click="statusFilter = chip.key"
          >
            <view v-if="chip.hasDot" class="chip-dot" :class="chip.dotClass"></view>
            <Icon v-else :name="chip.icon || ''" custom-class="chip-icon" />
            <text>{{ chip.label }}</text>
          </view>
        </view>
      </scroll-view>

      <!-- View Mode Toggle -->
      <view class="view-toggle">
        <view
          class="toggle-btn"
          :class="{ active: viewMode === 'list' }"
          @click="viewMode = 'list'"
        >
          <Icon name="list" />
          <text>列表视图</text>
        </view>
        <view
          class="toggle-btn"
          :class="{ active: viewMode === 'map' }"
          @click="viewMode = 'map'"
        >
          <Icon name="map" />
          <text>地图模式</text>
        </view>
      </view>

      <!-- Content Area -->
      <view v-if="viewMode === 'list'" class="list-content">
        <!-- 站点统计 -->
        <view class="list-header">
          <text class="list-title">监控列表</text>
          <text class="list-count">共 {{ filteredStations.length }} 个站点</text>
        </view>

        <!-- Empty State -->
        <view v-if="filteredStations.length === 0" class="empty-state">
          <Icon name="search_off" custom-class="empty-icon" />
          <text class="empty-text">未找到匹配的站点</text>
        </view>

        <!-- Station List -->
        <view v-else class="station-list">
          <view
            v-for="station in filteredStations"
            :key="station.id"
            class="station-card"
            @click="goToStation(station.id)"
          >
            <!-- Image Header -->
            <view class="card-image-wrapper">
              <image :src="station.image" mode="aspectFill" class="station-image" />
              <view class="image-overlay-gradient"></view>
              
              <!-- Status Badges (Top Right) -->
              <view class="status-group">
                <view class="status-pill" :class="getStatusClass(station.status)">
                  <Icon :name="getStatusIcon(station.status)" />
                  <text>{{ getStatusLabel(station.status) }}</text>
                </view>
                <view class="status-pill type-pill" :class="getTypeClass(station.config)">
                  <text>{{ getTypeLabel(station.config) }}</text>
                </view>
              </view>

              <!-- ID (Bottom Left) -->
              <view class="id-tag">
                <text>ID: SOL-00{{ station.id }}</text>
              </view>
            </view>

            <!-- Info Body -->
            <view class="card-body">
              <view class="card-title-row">
                <text class="station-name">{{ station.name }}</text>
              </view>
              <view class="card-location-row">
                <Icon name="location_on" />
                <text class="address-text">{{ station.address }}</text>
              </view>

              <!-- Divider -->
              <!-- <view class="card-divider"></view> -->

              <!-- Metrics Grid -->
              <view class="metrics-row">
                <view class="metric-col">
                  <text class="label">光伏功率</text>
                  <text class="value">
                    {{ formatMetric(station.pvPower) }}
                    <text class="unit" v-if="isValid(station.pvPower)">kW</text>
                  </text>
                </view>
                <view class="metric-divider"></view>
                <view class="metric-col">
                  <text class="label">储能容量</text>
                  <text class="value">
                    {{ formatMetric(station.storage) }}
                    <text class="unit" v-if="isValid(station.storage)">{{ getStorageUnit(station.storage) }}</text>
                  </text>
                </view>
                <view class="metric-divider"></view>
                <view class="metric-col">
                  <text class="label">充电桩</text>
                  <text class="value">
                    {{ formatMetric(station.chargers) }}
                    <text class="unit" v-if="isValid(station.chargers)">台</text>
                  </text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <view class="list-spacer"></view>
      </view>

      <!-- Map View -->
      <view v-else class="map-content">
        <AMapView :stations="filteredStations" />
      </view>
    </view>

    <!-- Location Picker -->
    <LocationPicker
      :isOpen="showLocationPicker"
      :provinces="provinces"
      :getCities="getCities"
      :getDistricts="getDistricts"
      @close="showLocationPicker = false"
      @confirm="handleLocationConfirm"
    />

    <!-- Login Modal -->
    <LoginModal />

    <!-- Bottom Nav (如果不使用 tabBar) -->
    <!-- <BottomNav /> -->
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { stations } from '@/mockData';
import { chinaRegions, getCities, getDistricts } from '@/data/chinaRegions';
import ActionCenter from '@/components/ActionCenter.vue';
import LocationPicker from '@/components/LocationPicker.vue';
import AMapView from '@/components/AMapView.vue';
import LoginModal from '@/components/LoginModal.vue';
import Icon from '@/components/Icon.vue';
import { useUserStore } from '@/stores/user';
import { navigateWithAuth } from '@/utils/authNav';
import type { Region, SelectedLocation } from '@/components/LocationPicker.vue';

// User Store
const userStore = useUserStore();

// 安全区域高度（状态栏 + 胶囊按钮）
const statusBarHeight = ref(0);
const safeAreaTop = computed(() => statusBarHeight.value + 48); // 额外增加48px给胶囊按钮

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync();
  statusBarHeight.value = sysInfo.statusBarHeight || 20;
});

type FilterStatus = 'all' | 'online' | 'alarm' | 'offline';
type ViewMode = 'list' | 'map';

interface StationConfig {
  hasPV?: boolean;
  hasESS?: boolean;
  hasEVSE?: boolean;
}

interface Station {
  id: string;
  name: string;
  status: 'online' | 'alarm' | 'offline';
  address: string;
  image?: string;
  pvPower?: string;
  storage?: string;
  chargers?: string;
  config?: StationConfig;
  lat?: number;
  lng?: number;
}

// State
const viewMode = ref<ViewMode>('list');
const statusFilter = ref<FilterStatus>('all');
const searchQuery = ref('');
const showLocationPicker = ref(false);
const selectedLocation = ref<SelectedLocation | null>(null);

// Region data
const provinces = chinaRegions;

// Filter chips config
const filterChips = [
  { key: 'all' as const, label: '全部', icon: 'check_circle', hasDot: false, activeClass: 'chip-all-active' },
  { key: 'online' as const, label: '运行中', hasDot: true, dotClass: 'dot-green', activeClass: 'chip-online-active' },
  { key: 'alarm' as const, label: '异常', hasDot: true, dotClass: 'dot-red', activeClass: 'chip-alarm-active' },
  { key: 'offline' as const, label: '离线', hasDot: true, dotClass: 'dot-gray', activeClass: 'chip-offline-active' },
];

// Computed
const filteredStations = computed(() => {
  return (stations as Station[]).filter((station) => {
    if (statusFilter.value !== 'all' && station.status !== statusFilter.value) {
      return false;
    }
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      if (
        !station.name.toLowerCase().includes(query) &&
        !station.id.toLowerCase().includes(query)
      ) {
        return false;
      }
    }
    return true;
  });
});

// Methods
const handleSearch = (e: any) => {
  searchQuery.value = e.detail.value;
};

const handleRemoveLocation = () => {
  selectedLocation.value = null;
};

const handleLocationConfirm = (location: SelectedLocation) => {
  selectedLocation.value = location;
};

const handleStationSelect = (station: Station) => {
  goToStation(station.id);
};

const goToStation = (id: string) => {
  const station = stations.find(s => s.id === id);
  const name = encodeURIComponent(station?.name || '');
  navigateWithAuth(`/pages/station/overview?id=${id}&name=${name}`);
};

// 登录相关
const handleShowLogin = () => {
  userStore.openLoginModal();
};

const goToProfile = () => {
  uni.switchTab({ url: '/pages/me/me' });
};

// Utility functions
const getStatusClass = (status: string) => {
  switch (status) {
    case 'online': return 'status-online';
    case 'alarm': return 'status-alarm';
    default: return 'status-offline';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'online': return 'bolt';
    case 'alarm': return 'warning';
    default: return 'cloud_off';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'online': return '运行正常';
    case 'alarm': return '设备告警';
    default: return '已离线';
  }
};

const getTypeClass = (config?: StationConfig) => {
  if (config?.hasPV && config?.hasESS && config?.hasEVSE) return 'type-full';
  if (config?.hasPV && config?.hasESS) return 'type-storage';
  return 'type-pv';
};

const getTypeLabel = (config?: StationConfig) => {
  if (config?.hasPV && config?.hasESS && config?.hasEVSE) return '光储充';
  if (config?.hasPV && config?.hasESS) return '光储';
  return '光伏';
};

const isValid = (val?: string) => {
  return val && val !== '--' && val !== '0';
};

const formatMetric = (val: string | undefined) => {
   if (!val || val === '--' || val === '0') return '--';
   return val.replace(/[^\d.]/g, '');
};

const getStorageUnit = (str?: string) => {
  return str?.includes('MWh') ? 'MWh' : 'kWh';
};;
</script>

<style scoped>
/* .home-page {
  position: relative;
  min-height: 100vh;
  background: #f8fafc;
  box-sizing: border-box;
  width: 100%;
  max-width: 100vw;
  padding-bottom: env(safe-area-inset-bottom);
} */

.home-page {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background: #f8fafc;
  box-sizing: border-box;
  width: 100%;
  max-width: 100vw;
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
  width: 320rpx;
  height: 320rpx;
  background: #60a5fa;
  top: -80rpx;
  left: -80rpx;
}

.blob-purple {
  width: 320rpx;
  height: 320rpx;
  background: #a78bfa;
  top: 320rpx;
  right: -80rpx;
}

.blob-teal {
  width: 240rpx;
  height: 240rpx;
  background: #5eead4;
  bottom: 320rpx;
  left: 40rpx;
}

/* Main Content */
.main-content {
  height: calc(100vh - env(safe-area-inset-bottom));
  padding: 0 32rpx;
  /* padding-top is set dynamically via :style binding */
  padding-bottom: 224rpx;
  position: relative;
  z-index: 10;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
  overflow-y: auto; /* Enable native scrolling */
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
  padding: 0 8rpx;
}

/* Login Trigger (未登录状态) */
.login-trigger {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 12rpx 24rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-radius: 100rpx;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.login-trigger:active {
  transform: scale(0.98);
}

.login-icon-wrapper {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-icon-wrapper .icon,
.login-icon-wrapper :deep(.uni-icon) {
  font-family: 'Material Symbols Outlined';
  font-size: 32rpx;
  color: #ffffff;
}

.login-text {
  font-size: 28rpx;
  font-weight: 600;
  color: #1e293b;
}

/* User Section (已登录状态) */
.user-section {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 8rpx 16rpx;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  border-radius: 100rpx;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.user-section:active {
  transform: scale(0.98);
}

.user-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  border: 2rpx solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 2rpx;
}

.user-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #0f172a;
}

.user-role {
  font-size: 20rpx;
  color: #64748b;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.action-btn-square {
  width: 80rpx;
  height: 80rpx;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}
.action-btn-square .icon,
.action-btn-square :deep(.uni-icon) {
  color: #64748B;
  font-size: 40rpx;
}

/* Search Section */
.search-section {
  display: flex;
  align-items: center;
  gap: 24rpx; /* Space between input and button */
  margin-bottom: 32rpx;
}

.search-input-wrapper {
  flex: 1; /* Input takes available space */
}

.search-input {
  width: 100%;
  height: 96rpx;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(20px);
  border: 2rpx solid rgba(255, 255, 255, 0.5);
  border-radius: 32rpx;
  padding: 0 40rpx;
  font-size: 28rpx;
  color: #0F172A;
  box-sizing: border-box;
  text-align: left; /* User input usually left aligned */
}
.placeholder-text {
  color: #94A3B8;
  text-align: left;
}

.filter-btn {
  width: 96rpx;
  height: 96rpx;
  background: #FFFFFF;
  border-radius: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(148, 163, 184, 0.1);
}

.filter-btn .icon,
.filter-btn :deep(.uni-icon) {
  font-size: 48rpx;
  color: #334155;
  font-weight: 600;
}

/* Location Tags */
.location-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.location-tag {
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 8rpx 24rpx;
  background: rgba(15, 122, 230, 0.1);
  border: 1px solid rgba(15, 122, 230, 0.2);
  border-radius: 100rpx;
}

.location-tag text {
  font-size: 24rpx;
  font-weight: 500;
  color: #0f7ae6;
}

.tag-close {
  width: 32rpx;
  height: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.tag-close .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 24rpx;
  color: #0f7ae6;
}

/* Filter Chips */
.filter-chips {
  white-space: nowrap;
  margin-bottom: 24rpx;
  padding-bottom: 8rpx;
}

.chips-wrapper {
  display: inline-flex;
  gap: 16rpx;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx 24rpx;
  border-radius: 100rpx;
  font-size: 22rpx;
  font-weight: 500;
  flex-shrink: 0;
  transition: all 0.2s;
}

.chip-inactive {
  background: #f3f4f6;
  color: #6b7280;
}

.chip-all-active {
  background: #2563eb;
  color: #fff;
}

.chip-online-active {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #22c55e;
}

.chip-alarm-active {
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #ef4444;
}

.chip-offline-active {
  background: #e5e7eb;
  color: #374151;
  border: 1px solid #9ca3af;
}

.chip-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
}

.dot-green {
  background: #22c55e;
}

.dot-red {
  background: #ef4444;
}

.dot-gray {
  background: #9ca3af;
}

.chip-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 28rpx;
}

/* View Toggle */
.view-toggle {
  display: flex;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  padding: 8rpx;
  border-radius: 24rpx;
  margin-bottom: 32rpx;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.toggle-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  padding: 16rpx;
  border-radius: 16rpx;
  font-size: 28rpx;
  font-weight: 600;
  color: #64748b;
  transition: all 0.2s;
}

.toggle-btn.active {
  background: #fff;
  color: #1e293b;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.toggle-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 32rpx;
}

/* List Content */
.list-content {
  padding-bottom: 64rpx;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32rpx;
  padding: 0 8rpx;
}

.list-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #1e293b;
}

.list-count {
  font-size: 24rpx;
  font-weight: 500;
  color: #64748b;
  background: rgba(255, 255, 255, 0.5);
  padding: 8rpx 20rpx;
  border-radius: 16rpx;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 128rpx 0;
  color: #94a3b8;
}

.empty-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 112rpx;
  opacity: 0.5;
  margin-bottom: 32rpx;
}

.empty-text {
  font-size: 28rpx;
}

/* Station List */
.station-list {
  display: flex;
  flex-direction: column;
  gap: 40rpx;
}

/* Station Card */
.station-card {
  background: #FFFFFF;
  border-radius: 40rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 32rpx rgba(100, 116, 139, 0.08); /* Softer shadow */
  margin-bottom: 40rpx;
}

.card-image-wrapper {
  position: relative;
  height: 360rpx;
  width: 100%;
}

.station-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-overlay-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.6) 100%);
}

.status-group {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12rpx;
}

.status-pill {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 8rpx 20rpx;
  border-radius: 100rpx;
  font-size: 22rpx;
  font-weight: 600;
  backdrop-filter: blur(12px);
}

.status-pill.status-online {
  background: #22C55E;
  color: #fff;
}
.status-pill.status-alarm {
  background: #EF4444;
  color: #fff;
}
.status-pill.status-offline {
  background: #94A3B8;
  color: #fff;
}

.type-pill {
  justify-content: center;
}

.type-pill.type-full {
  background: #10B981; /* Emerald */
  color: #fff;
}
.type-pill.type-storage {
  background: #3B82F6; /* Blue */
  color: #fff;
}
.type-pill.type-pv {
  background: #F59E0B; /* Amber/Orange */
  color: #fff;
}

.status-pill .icon {
  font-size: 24rpx;
}

.id-tag {
  position: absolute;
  bottom: 24rpx;
  left: 24rpx;
}
.id-tag text {
  font-family: 'Courier New', monospace;
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.9);
  background: rgba(0,0,0,0.3);
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  letter-spacing: 1rpx;
}

/* Card Body */
.card-body {
  padding: 32rpx;
}

.card-title-row .station-name {
  font-size: 34rpx;
  font-weight: 700;
  color: #0F172A;
  margin-bottom: 12rpx;
  display: block;
}

.card-location-row {
  display: flex;
  align-items: center;
  gap: 8rpx;
  margin-bottom: 32rpx;
}

.card-location-row .icon {
  color: #94A3B8;
  font-size: 32rpx;
}

.card-location-row .address-text {
  font-size: 24rpx;
  color: #64748B;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.metrics-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx;
  background: #F8FAFC;
  border-radius: 20rpx;
}

.metric-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.metric-divider {
  width: 2rpx;
  height: 48rpx;
  background: #E2E8F0;
  margin: 0 16rpx;
}

.metric-col .label {
  font-size: 22rpx;
  color: #94A3B8;
}

.metric-col .value {
  font-size: 32rpx;
  font-weight: 700;
  color: #0F172A;
}

.metric-col .unit {
  font-size: 20rpx;
  color: #64748B;
  font-weight: 500;
  margin-left: 4rpx;
}

/* Card Info */
.card-info {
  padding: 40rpx;
}

.card-title {
  font-size: 36rpx;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8rpx;
}

.card-address {
  display: flex;
  align-items: center;
  gap: 8rpx;
  margin-bottom: 32rpx;
}

.address-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 30rpx;
  color: #64748b;
}

.address-text {
  font-size: 24rpx;
  color: #64748b;
}

/* Metrics Grid */
.metrics-grid {
  display: flex;
  padding: 28rpx;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 32rpx;
  border: 1px solid rgba(255, 255, 255, 0.4);
}

.metric {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.metric-border {
  padding-left: 24rpx;
  border-left: 1px solid rgba(0, 0, 0, 0.05);
}

.metric-label {
  font-size: 20rpx;
  color: #64748b;
}

.metric-value {
  font-size: 32rpx;
  font-weight: 700;
  color: #1e293b;
}

.metric-unit {
  font-size: 20rpx;
  font-weight: 500;
  color: #64748b;
  margin-left: 4rpx;
}

.list-spacer {
  height: 64rpx;
}

/* Map Content */
.map-content {
  height: 960rpx;
  border-radius: 48rpx;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
}

/* Icon Base */
.icon {
  font-family: 'Material Symbols Outlined';
}

/* 小程序 uni-icon 穿透样式 */
:deep(.uni-icon) {
  font-size: inherit;
  color: inherit;
}
</style>
