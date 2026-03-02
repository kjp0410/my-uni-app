<template>
  <view class="map-container">
    <!-- Map View (使用 UniApp 地图组件) -->
    <map
      id="stationMap"
      class="map"
      :latitude="mapCenter.latitude"
      :longitude="mapCenter.longitude"
      :scale="mapScale"
      :markers="markers"
      :show-location="true"
      @markertap="onMarkerTap"
      @callouttap="onCalloutTap"
    />

    <!-- Zoom Controls -->
    <view class="zoom-controls">
      <view class="zoom-btn" @click="zoomIn">
        <Icon name="add" />
      </view>
      <view class="zoom-btn" @click="zoomOut">
        <Icon name="remove" />
      </view>
    </view>

    <!-- My Location Button -->
    <view class="location-btn" @click="moveToLocation">
      <Icon name="my_location" />
    </view>

    <!-- Selected Station Card -->
    <view v-if="selectedStation" class="station-card">
      <view class="card-image" :style="{ backgroundImage: `url(${selectedStation.image})` }">
        <view class="image-overlay"></view>
        <view class="status-badge" :class="getStatusClass(selectedStation.status)">
          <view class="status-dot"></view>
          <text class="status-text">{{ getStatusText(selectedStation.status) }}</text>
        </view>
        <view class="close-btn" @click="selectedStation = null">
          <Icon name="close" />
        </view>
        <view class="card-title-area">
          <text class="card-title">{{ selectedStation.name }}</text>
        </view>
      </view>
      <view class="card-footer">
        <view class="card-content-wrapper">
          <view class="address-row">
            <Icon name="location_on" custom-class="location-icon" />
            <text class="address">{{ selectedStation.address }}</text>
          </view>
          
          <!-- 3-Column Metrics Grid -->
          <view class="metrics-grid">
             <!-- Column 1: PV Power -->
             <view class="metric-item">
                <text class="metric-label">光伏功率</text>
                <text class="metric-value">
                   {{ formatMetric(selectedStation.pvPower, 'kW') }}
                   <text class="unit" v-if="isValid(selectedStation.pvPower)">kW</text>
                </text>
             </view>
             <view class="divider"></view>
             
             <!-- Column 2: Storage Capacity -->
             <view class="metric-item">
                <text class="metric-label">储能容量</text>
                <text class="metric-value">
                   {{ formatMetric(selectedStation.storage, 'kWh') }}
                   <text class="unit" v-if="isValid(selectedStation.storage)">kWh</text>
                </text>
             </view>
             <view class="divider"></view>
             
             <!-- Column 3: Chargers -->
             <view class="metric-item">
                <text class="metric-label">充电桩</text>
                <text class="metric-value">
                   {{ formatMetric(selectedStation.chargers, '台') }}
                   <text class="unit" v-if="isValid(selectedStation.chargers)">台</text>
                </text>
             </view>
          </view>
        </view>
        
        <view class="go-btn" @click="goToStation(selectedStation.id)">
          <Icon name="arrow_forward" />
        </view>
      </view>
    </view>

    <!-- Loading State -->
    <view v-if="loading" class="loading-overlay">
      <view class="loading-spinner"></view>
      <text class="loading-text">地图加载中...</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { wgs84ToGcj02 } from '@/utils/coordTransform';
import Icon from '@/components/Icon.vue';

interface Station {
  id: string;
  name: string;
  status: 'online' | 'alarm' | 'offline';
  address: string;
  image?: string;
  lat?: number;
  lng?: number;
  pvPower?: string;
  storage?: string;
  chargers?: string;
  config?: {
    hasPV?: boolean;
    hasESS?: boolean;
    hasEVSE?: boolean;
  };
}

interface AMapViewProps {
  stations: Station[];
}

const props = defineProps<AMapViewProps>();

const emit = defineEmits<{
  (e: 'stationSelect', station: Station): void;
}>();

const loading = ref(true);
const mapScale = ref(5);
const selectedStation = ref<Station | null>(null);

const mapCenter = ref({
  latitude: 39.90923,
  longitude: 116.397428,
});

// 生成地图标记点
const markers = computed(() => {
  return props.stations.map((station, index) => {
    const iconPath = getMarkerIcon(station.status);
    // 坐标转换：如果是 WGS84 需要转换为 GCJ02
    let lat = station.lat || 31.2304;
    let lng = station.lng || 121.4737;

    // UniApp 地图默认使用 GCJ02 坐标系
    // 如果你的数据是 WGS84，需要转换
    // const [gcjLng, gcjLat] = wgs84ToGcj02(lng, lat);

    return {
      id: index,
      stationId: station.id,
      latitude: lat,
      longitude: lng,
      iconPath,
      width: 24,
      height: 24,
      callout: {
        content: station.name.length > 8 ? station.name.substring(0, 8) + '...' : station.name,
        color: '#334155',
        fontSize: 11,
        borderRadius: 4,
        bgColor: '#ffffff',
        padding: 6,
        display: 'ALWAYS',
      },
    };
  });
});

const getMarkerIcon = (status: string) => {
  const onlineIcon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxNCIgZmlsbD0iIzEwYjk4MSIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iOCIgZmlsbD0iIzEwYjk4MSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjMiLz48L3N2Zz4=';
  const alarmIcon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxNCIgZmlsbD0iI2VmNDQ0NCIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iOCIgZmlsbD0iI2VmNDQ0NCIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjMiLz48L3N2Zz4=';
  const offlineIcon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxNCIgZmlsbD0iIzljYTNhZiIgb3BhY2l0eT0iMC4yIi8+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iOCIgZmlsbD0iIzljYTNhZiIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjMiLz48L3N2Zz4=';

  switch (status) {
    case 'alarm':
      return alarmIcon;
    case 'offline':
      return offlineIcon;
    default:
      return onlineIcon;
  }
};

const getStatusClass = (status: string) => {
  switch (status) {
    case 'online':
      return 'status-online';
    case 'alarm':
      return 'status-alarm';
    default:
      return 'status-offline';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'online':
      return '在线';
    case 'alarm':
      return '告警';
    default:
      return '离线';
  }
};

const onMarkerTap = (e: any) => {
  const markerId = e.detail.markerId;
  const marker = markers.value[markerId];
  if (marker) {
    const station = props.stations.find((s) => s.id === marker.stationId);
    if (station) {
      selectedStation.value = station;
      emit('stationSelect', station);
    }
  }
};

const onCalloutTap = (e: any) => {
  onMarkerTap(e);
};

const zoomIn = () => {
  if (mapScale.value < 20) {
    mapScale.value += 1;
  }
};

const zoomOut = () => {
  if (mapScale.value > 3) {
    mapScale.value -= 1;
  }
};

const moveToLocation = () => {
  // 先检查授权状态
  uni.getSetting({
    success: (res) => {
      if (res.authSetting['scope.userLocation']) {
        // 已授权，直接获取位置
        getLocationAndMove();
      } else if (res.authSetting['scope.userLocation'] === false) {
        // 用户之前拒绝过，引导去设置页
        uni.showModal({
          title: '位置授权',
          content: '需要获取您的位置信息，请在设置中开启位置权限',
          confirmText: '去设置',
          success: (modalRes) => {
            if (modalRes.confirm) {
              uni.openSetting({
                success: (settingRes) => {
                  if (settingRes.authSetting['scope.userLocation']) {
                    getLocationAndMove();
                  }
                },
              });
            }
          },
        });
      } else {
        // 首次请求授权
        uni.authorize({
          scope: 'scope.userLocation',
          success: () => {
            getLocationAndMove();
          },
          fail: () => {
            uni.showToast({
              title: '授权失败',
              icon: 'none',
            });
          },
        });
      }
    },
  });
};

const getLocationAndMove = () => {
  uni.getLocation({
    type: 'gcj02',
    success: (res) => {
      mapCenter.value = {
        latitude: res.latitude,
        longitude: res.longitude,
      };
      mapScale.value = 12;
    },
    fail: (err) => {
      console.error('getLocation fail:', err);
      uni.showToast({
        title: '获取位置失败',
        icon: 'none',
      });
    },
  });
};

const goToStation = (stationId: string) => {
  uni.navigateTo({
    url: `/pages/station/overview?id=${stationId}`,
  });
};

const isValid = (val?: string) => {
  return val && val !== '--' && val !== '0';
};

const formatMetric = (val: string | undefined, unit: string) => {
   if (!val || val === '--' || val === '0') return '--';
   // Remove non-numeric chars except dot
   return val.replace(/[^\d.]/g, '');
};

onMounted(() => {
  // 模拟加载完成
  setTimeout(() => {
    loading.value = false;
  }, 500);
});
</script>

<style scoped>
.map-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.map {
  width: 100%;
  height: 100%;
}

/* Zoom Controls */
.zoom-controls {
  position: absolute;
  top: 32rpx;
  right: 32rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  z-index: 10;
}

.zoom-btn {
  width: 80rpx;
  height: 80rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.zoom-btn:active {
  transform: scale(0.95);
}

/* Location Button */
.location-btn {
  position: absolute;
  bottom: 320rpx;
  right: 32rpx;
  width: 96rpx;
  height: 96rpx;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.location-btn:active {
  transform: scale(0.95);
}

.icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
  color: #475569;
}

/* Selected Station Card */
.station-card {
  position: absolute;
  bottom: 160rpx;
  left: 32rpx;
  right: 32rpx;
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.15);
  border: 1px solid #e2e8f0;
  overflow: hidden;
  z-index: 20;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card-image {
  height: 224rpx;
  width: 100%;
  background-size: cover;
  background-position: center;
  position: relative;
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
}

.status-badge {
  position: absolute;
  top: 16rpx;
  right: 16rpx;
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 4rpx 16rpx;
  border-radius: 100rpx;
  font-size: 20rpx;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1rpx;
}

.status-online {
  background: rgba(16, 185, 129, 0.9);
  color: #fff;
}

.status-alarm {
  background: rgba(245, 158, 11, 0.9);
  color: #fff;
}

.status-offline {
  background: rgba(100, 116, 139, 0.9);
  color: #fff;
}

.status-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: #fff;
}

.status-text {
  font-size: 20rpx;
}

.close-btn {
  position: absolute;
  top: 24rpx;
  left: 24rpx;
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  z-index: 10;
}

.close-btn .icon {
  color: #1e293b;
  font-size: 40rpx;
}

.card-title-area {
  position: absolute;
  bottom: 16rpx;
  left: 24rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #fff;
}

.card-footer {
  padding: 24rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-info {
  display: flex;
  flex-direction: column;
}

.station-id {
  font-size: 20rpx;
  color: #94a3b8;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 2rpx;
}

.card-content-wrapper {
   flex: 1;
   margin-right: 24rpx;
}

.address-row {
  display: flex;
  align-items: center;
  gap: 4rpx;
  margin-bottom: 24rpx;
}

.metrics-grid {
  display: flex;
  align-items: center;
  /* background: #F8FAFC; */
  /* padding: 20rpx; */
  border-radius: 20rpx;
}

.metric-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center; /* Center align like in the image */
  gap: 8rpx;
}

.metric-label {
  font-size: 22rpx;
  color: #64748B;
}

.metric-value {
  font-size: 32rpx;
  font-weight: 700;
  color: #0F172A;
  font-family: 'DIN Alternate', sans-serif;
}

.metric-value .unit {
  font-size: 20rpx;
  font-weight: 400;
  color: #64748B;
  margin-left: 2rpx;
}

.divider {
  width: 2rpx;
  height: 48rpx;
  background: #E2E8F0;
}

.location-icon {
  font-size: 28rpx;
  color: #64748b;
}

.address {
  font-size: 24rpx;
  color: #475569;
}

.go-btn {
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #0f7ae6;
  box-shadow: 0 8rpx 24rpx rgba(15, 122, 230, 0.4);
  flex-shrink: 0;
}

.go-btn .icon {
  color: #fff;
  font-size: 40rpx;
}

.go-btn:active {
  transform: scale(0.95);
}

/* Loading Overlay */
.loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
}

.loading-spinner {
  width: 80rpx;
  height: 80rpx;
  border: 8rpx solid #e2e8f0;
  border-top-color: #0f7ae6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 24rpx;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  font-size: 28rpx;
  color: #64748b;
}
</style>
