<template>
  <!-- Backdrop -->
  <view v-if="isOpen" class="backdrop" @click="handleClose"></view>

  <!-- Bottom Sheet -->
  <view v-if="isOpen" class="bottom-sheet">
    <!-- Header -->
    <view class="sheet-header">
      <text class="reset-btn" @click="handleReset">重置</text>
      <text class="sheet-title">选择位置</text>
      <text class="confirm-btn" @click="handleConfirm">确定</text>
    </view>

    <!-- Selection Summary -->
    <view class="selection-summary">
      <text class="summary-label">已选：</text>
      <text class="summary-value">
        {{ selectedProvince?.name || '请选择省份' }}
        {{ selectedCity ? ` / ${selectedCity.name}` : '' }}
        {{ selectedDistrict ? ` / ${selectedDistrict.name}` : '' }}
      </text>
    </view>

    <!-- Three Column Picker -->
    <view class="picker-columns">
      <!-- Province Column -->
      <scroll-view class="picker-column column-left" scroll-y :show-scrollbar="false">
        <view class="column-content">
          <view
            v-for="province in provinces"
            :key="province.code"
            class="picker-item"
            :class="{ active: selectedProvince?.code === province.code }"
            @click="handleSelectProvince(province)"
          >
            {{ province.name }}
          </view>
        </view>
      </scroll-view>

      <!-- City Column -->
      <scroll-view class="picker-column column-center" scroll-y :show-scrollbar="false">
        <view class="column-content">
          <view v-if="cities.length === 0" class="empty-hint">← 请先选择省份</view>
          <view
            v-for="city in cities"
            :key="city.code"
            class="picker-item"
            :class="{ active: selectedCity?.code === city.code }"
            @click="handleSelectCity(city)"
          >
            {{ city.name }}
          </view>
        </view>
      </scroll-view>

      <!-- District Column -->
      <scroll-view class="picker-column column-right" scroll-y :show-scrollbar="false">
        <view class="column-content">
          <view v-if="districts.length === 0" class="empty-hint">
            {{ selectedCity ? '暂无区县' : '← 请先选择城市' }}
          </view>
          <view
            v-for="district in districts"
            :key="district.code"
            class="picker-item"
            :class="{ active: selectedDistrict?.code === district.code }"
            @click="handleSelectDistrict(district)"
          >
            {{ district.name }}
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- Bottom Safe Area -->
    <view class="safe-area"></view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';

export interface Region {
  code: string;
  name: string;
}

export interface SelectedLocation {
  province?: Region;
  city?: Region;
  district?: Region;
}

interface LocationPickerProps {
  isOpen: boolean;
  initialLocation?: SelectedLocation;
  // 需要外部传入区域数据
  provinces?: Region[];
  getCities?: (provinceCode: string) => Region[];
  getDistricts?: (provinceCode: string, cityCode: string) => Region[];
}

const props = withDefaults(defineProps<LocationPickerProps>(), {
  isOpen: false,
  provinces: () => [],
  getCities: () => () => [],
  getDistricts: () => () => [],
});

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'confirm', location: SelectedLocation): void;
}>();

const selectedProvince = ref<Region | null>(props.initialLocation?.province || null);
const selectedCity = ref<Region | null>(props.initialLocation?.city || null);
const selectedDistrict = ref<Region | null>(props.initialLocation?.district || null);

const cities = ref<Region[]>([]);
const districts = ref<Region[]>([]);

// 监听省份选择
watch(selectedProvince, (newProvince) => {
  if (newProvince) {
    cities.value = props.getCities(newProvince.code);
    selectedCity.value = null;
    selectedDistrict.value = null;
    districts.value = [];
  } else {
    cities.value = [];
    districts.value = [];
  }
});

// 监听城市选择
watch(selectedCity, (newCity) => {
  if (selectedProvince.value && newCity) {
    districts.value = props.getDistricts(selectedProvince.value.code, newCity.code);
    selectedDistrict.value = null;
  } else {
    districts.value = [];
  }
});

const handleSelectProvince = (province: Region) => {
  selectedProvince.value = province;
};

const handleSelectCity = (city: Region) => {
  selectedCity.value = city;
};

const handleSelectDistrict = (district: Region) => {
  selectedDistrict.value = district;
};

const handleConfirm = () => {
  emit('confirm', {
    province: selectedProvince.value || undefined,
    city: selectedCity.value || undefined,
    district: selectedDistrict.value || undefined,
  });
  emit('close');
};

const handleClose = () => {
  emit('close');
};

const handleReset = () => {
  selectedProvince.value = null;
  selectedCity.value = null;
  selectedDistrict.value = null;
  cities.value = [];
  districts.value = [];
};
</script>

<style scoped>
.backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8rpx);
  z-index: 50;
}

.bottom-sheet {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(24px);
  border-radius: 48rpx 48rpx 0 0;
  z-index: 50;
  max-height: 70vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 -16rpx 48rpx rgba(0, 0, 0, 0.15);
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.sheet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx 40rpx;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  flex-shrink: 0;
}

.reset-btn {
  font-size: 28rpx;
  color: #64748b;
  font-weight: 500;
}

.sheet-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
}

.confirm-btn {
  font-size: 28rpx;
  color: #0f7ae6;
  font-weight: 600;
}

.selection-summary {
  padding: 24rpx 40rpx;
  background: rgba(0, 0, 0, 0.02);
  border-bottom: 1px solid rgba(0, 0, 0, 0.03);
  flex-shrink: 0;
}

.summary-label {
  font-size: 24rpx;
  color: #64748b;
}

.summary-value {
  font-size: 24rpx;
  color: #0f172a;
  font-weight: 600;
  margin-left: 8rpx;
}

.picker-columns {
  display: flex;
  flex: 1;
  min-height: 0;
}

.picker-column {
  flex: 1;
  height: 500rpx;
}

.column-left {
  background: rgba(0, 0, 0, 0.02);
  border-right: 1px solid rgba(0, 0, 0, 0.03);
}

.column-center {
  background: rgba(0, 0, 0, 0.01);
  border-right: 1px solid rgba(0, 0, 0, 0.03);
}

.column-right {
  background: transparent;
}

.column-content {
  padding: 16rpx 0;
}

.picker-item {
  padding: 24rpx 32rpx;
  font-size: 28rpx;
  color: #475569;
  transition: all 0.2s;
}

.picker-item.active {
  background: rgba(15, 122, 230, 0.1);
  color: #0f7ae6;
  font-weight: 600;
  border-right: 4rpx solid #0f7ae6;
}

.empty-hint {
  padding: 80rpx 32rpx;
  text-align: center;
  font-size: 28rpx;
  color: #94a3b8;
}

.safe-area {
  height: 64rpx;
  flex-shrink: 0;
  background: rgba(0, 0, 0, 0.01);
}
</style>
