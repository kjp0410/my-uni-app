<template>
  <view class="weather-widget">
    <view class="weather-icon" :class="weatherBgClass">
      <text class="icon-text">{{ weatherIcon }}</text>
    </view>
    <view class="weather-info">
      <text class="city">{{ weatherData.city }}</text>
      <text class="temperature">{{ weatherData.temperature }}°C</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';

interface WeatherData {
  city: string;
  weather: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'overcast';
  temperature: number;
}

// Mock weather data - 实际项目中应调用高德天气API
const weatherData = reactive<WeatherData>({
  city: '上海',
  weather: 'sunny',
  temperature: 25,
});

const weatherIcons: Record<WeatherData['weather'], string> = {
  sunny: 'sunny',
  cloudy: 'cloud',
  rainy: 'rainy',
  snowy: 'ac_unit',
  overcast: 'filter_drama',
};

const weatherBgClasses: Record<WeatherData['weather'], string> = {
  sunny: 'bg-sunny',
  cloudy: 'bg-cloudy',
  rainy: 'bg-rainy',
  snowy: 'bg-snowy',
  overcast: 'bg-overcast',
};

const weatherIcon = computed(() => weatherIcons[weatherData.weather]);
const weatherBgClass = computed(() => weatherBgClasses[weatherData.weather]);
</script>

<style scoped>
.weather-widget {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.weather-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.icon-text {
  font-family: 'Material Symbols Outlined';
  color: #fff;
  font-size: 36rpx;
}

.weather-info {
  display: flex;
  flex-direction: column;
}

.city {
  font-size: 24rpx;
  font-weight: 500;
  color: #475569;
}

.temperature {
  font-size: 28rpx;
  font-weight: 700;
  color: #0f172a;
}

/* Weather background gradients */
.bg-sunny {
  background: linear-gradient(135deg, #fbbf24, #f97316);
}

.bg-cloudy {
  background: linear-gradient(135deg, #94a3b8, #64748b);
}

.bg-rainy {
  background: linear-gradient(135deg, #60a5fa, #2563eb);
}

.bg-snowy {
  background: linear-gradient(135deg, #67e8f9, #60a5fa);
}

.bg-overcast {
  background: linear-gradient(135deg, #64748b, #475569);
}
</style>
