<template>
  <scroll-view class="filter-container" scroll-x :show-scrollbar="false">
    <view class="filter-wrapper">
      <view
        v-for="option in filterOptions"
        :key="option.key"
        class="filter-chip"
        :class="[
          activeFilter === option.key ? option.activeBg : 'chip-inactive',
          activeFilter === option.key ? 'chip-active' : ''
        ]"
        @click="handleFilterChange(option.key)"
      >
        <text class="chip-icon" :class="activeFilter === option.key ? '' : option.colorClass">
          {{ option.icon }}
        </text>
        <text class="chip-label">{{ option.label }}</text>
      </view>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
export type FilterStatus = 'all' | 'online' | 'alarm' | 'offline';

interface StatusFilterChipsProps {
  activeFilter: FilterStatus;
}

interface FilterOption {
  key: FilterStatus;
  label: string;
  icon: string;
  colorClass: string;
  activeBg: string;
}

const props = defineProps<StatusFilterChipsProps>();

const emit = defineEmits<{
  (e: 'update:activeFilter', filter: FilterStatus): void;
  (e: 'filterChange', filter: FilterStatus): void;
}>();

const filterOptions: FilterOption[] = [
  {
    key: 'all',
    label: '全部站点',
    icon: 'dashboard',
    colorClass: 'color-slate',
    activeBg: 'bg-primary',
  },
  {
    key: 'online',
    label: '在线',
    icon: 'check_circle',
    colorClass: 'color-emerald',
    activeBg: 'bg-emerald',
  },
  {
    key: 'alarm',
    label: '告警',
    icon: 'warning',
    colorClass: 'color-red',
    activeBg: 'bg-red',
  },
  {
    key: 'offline',
    label: '离线',
    icon: 'cloud_off',
    colorClass: 'color-gray',
    activeBg: 'bg-slate',
  },
];

const handleFilterChange = (filter: FilterStatus) => {
  emit('update:activeFilter', filter);
  emit('filterChange', filter);
};
</script>

<style scoped>
.filter-container {
  white-space: nowrap;
  padding: 8rpx 0;
  margin: 0 -8rpx;
}

.filter-wrapper {
  display: inline-flex;
  gap: 16rpx;
  padding: 0 8rpx;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 12rpx;
  padding: 12rpx 24rpx;
  border-radius: 100rpx;
  font-size: 28rpx;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.2s;
}

.chip-inactive {
  background: #fff;
  border: 1px solid #e2e8f0;
}

.chip-active {
  color: #fff;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
}

.chip-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 32rpx;
}

.chip-label {
  font-size: 28rpx;
}

/* Active backgrounds */
.bg-primary {
  background: #0f7ae6;
}

.bg-emerald {
  background: #10b981;
}

.bg-red {
  background: #ef4444;
}

.bg-slate {
  background: #64748b;
}

/* Icon colors for inactive state */
.color-slate {
  color: #64748b;
}

.color-emerald {
  color: #10b981;
}

.color-red {
  color: #ef4444;
}

.color-gray {
  color: #94a3b8;
}
</style>
