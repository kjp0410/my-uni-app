<template>
  <StationLayout :stationId="stationId" :stationName="stationName">
    <view class="content-scroll">
      <!-- 1. Station Info Card -->
      <view class="glass-panel station-card">
        <view class="station-header">

           <text class="station-title">{{ stationName }}</text>
           <view class="status-badge" :class="stationStatus">
             <view class="dot"></view>
             <text>{{ stationStatus === 'normal' ? '正常' : '告警' }}</text>
           </view>
        </view>
        
        <view class="station-tags">
          <view class="info-pill yellow" v-if="config.hasPV">
             <Icon name="solar_power" />
             <text>PV: {{ siteData.capacity }}</text>
          </view>
          <view class="info-pill blue" v-if="config.hasESS">
             <Icon name="battery_charging_full" />
             <text>ESS: {{ siteData.storageCapacity }}</text>
          </view>
          <view class="info-pill green" v-if="config.hasEVSE">
             <Icon name="ev_station" />
             <text>EVSE: {{ siteData.chargerCount }}</text>
          </view>
          <view class="info-pill gray">
             <Icon name="light_mode" />
             <text>{{ weatherData.irradiance }} W/m²</text>
          </view>
          
          <!-- Weather Info Next to Irradiance -->
          <view class="info-pill" :class="weatherClass">
             <Icon :name="weatherIconName" />
             <text>{{ weatherData.temperature }}°C {{ weatherLabel }}</text>
          </view>
        </view>
      </view>

      <!-- Carbon Analysis Summary Card -->
      <view class="glass-panel carbon-summary-card">
         <view class="carbon-summary-header">
            <Icon name="energy_savings_leaf" custom-class="carbon-icon" />
            <text class="panel-title" style="margin-bottom: 0;">碳排分析概览</text>
         </view>
         <view class="carbon-summary-grid">
            <view class="c-sum-item">
               <text class="c-sum-label">单位能耗碳排放</text>
               <view class="c-sum-val-row">
                  <text class="c-sum-val highlight">0.35</text>
                  <text class="c-sum-unit">tCO₂e/tce</text>
               </view>
            </view>
            <view class="c-sum-item">
               <text class="c-sum-label">当年综合能耗</text>
               <view class="c-sum-val-row">
                  <text class="c-sum-val">1.2</text>
                  <text class="c-sum-unit">万tce</text>
               </view>
            </view>
            <view class="c-sum-item">
               <text class="c-sum-label">非化石能源占比</text>
               <view class="c-sum-val-row">
                  <text class="c-sum-val green">85</text>
                  <text class="c-sum-unit">%</text>
               </view>
            </view>
         </view>
      </view>

      <!-- 2. Energy Flow Topology -->
      <view class="glass-panel topology-card">
        <text class="panel-title">能量流拓扑</text>
        
        <view class="topo-container">
           <!-- Top Row: Sources (PV & Grid) -->
           <view class="topo-row top-row" :class="{'center-single': !config.hasPV}">
              <!-- Grid Card (Moved to top) -->
              <view class="topo-card light-green">
                 <view class="card-inner">
                    <view class="icon-section">
                       <Icon name="electrical_services" custom-class="grid-icon" />
                    </view>
                    <text class="card-title">电网 Grid</text>
                    <text class="main-val">{{ flowData.grid }} <text class="unit">kW</text></text>
                    <text class="sub-val">购{{ gridMetrics.todayBuy }}/售{{ gridMetrics.todaySell }}</text>
                    <text class="status-val text-green">{{ gridMetrics.status }}</text>
                 </view>
                 
                 <!-- Connection Line (Down to Bus) -->
                 <view class="line-container vertical down">
                    <view class="dashed-line green"></view>
                    <view class="particle green" :class="gridMetrics.status.includes('购') ? 'flow-down' : 'flow-up'"></view>
                    <text class="line-label green">{{ gridMetrics.status.includes('购') ? '↓' : '↑' }} {{ flowData.grid }}kW</text>
                 </view>
              </view>

              <!-- PV Card -->
              <view class="topo-card light-green" v-if="config.hasPV">
                 <view class="card-inner">
                    <view class="icon-section">
                       <Icon name="wb_sunny" custom-class="pv-icon" />
                    </view>
                    <text class="card-title">光伏 PV</text>
                    <text class="main-val">{{ flowData.pv }} <text class="unit">kW</text></text>
                    <text class="sub-val">{{ pvMetrics.todayGen }} kWh/日</text>
                    <text class="status-val text-green">{{ pvMetrics.status }}</text>
                 </view>
                 
                 <!-- Connection Line (Down to Bus) -->
                 <view class="line-container vertical down">
                    <view class="dashed-line green"></view>
                    <view class="particle green flow-down"></view>
                    <text class="line-label green">{{ flowData.pv }}kW ↓</text>
                 </view>
              </view>
           </view>

           <!-- Middle Row: EMS Bus -->
           <view class="topo-row middle-row">
              <view class="ems-bus-card">
                 <view class="bus-icon-bg">
                    <Icon name="hub" />
                 </view>
                 <text class="bus-title">EMS 母线</text>
                 <view class="bus-tag">
                    <text>{{ (flowData.pv + Math.abs(flowData.grid) + Math.abs(flowData.battery)).toFixed(1) }} kW</text>
                 </view>
              </view>
           </view>

           <!-- Bottom Row: Loads & Storage (ESS, EVSE, Building) -->
           <view class="topo-row bottom-row" :class="{'center-single': !config.hasESS && !config.hasEVSE}">
              <!-- ESS Card (Moved to bottom) -->
              <view class="topo-card light-blue" v-if="config.hasESS">
                 <!-- Connection Line (Up to Bus) -->
                 <view class="line-container vertical up">
                    <view class="dashed-line blue"></view>
                    <view class="particle blue" :class="batteryMetrics.status.includes('充电') ? 'flow-down' : 'flow-up'"></view>
                    <text class="line-label blue bottom-label">
                       {{ batteryMetrics.status.includes('充电') ? '↓' : '↑' }} {{ batteryMetrics.power }}kW
                    </text>
                 </view>
                 
                 <view class="card-inner">
                    <view class="icon-section">
                       <Icon name="battery_full" custom-class="ess-icon" />
                    </view>
                    <text class="card-title">储能 ESS</text>
                    <text class="main-val">{{ batteryMetrics.soc }}<text class="unit">%</text></text>
                    <text class="sub-val">{{ batteryMetrics.power }} kW</text>
                    <text class="status-val text-blue">{{ batteryMetrics.status }}</text>
                 </view>
              </view>

              <!-- EVSE Card -->
              <view class="topo-card light-green" v-if="config.hasEVSE">
                 <!-- Connection Line (Up to Bus) -->
                 <view class="line-container vertical up">
                    <view class="dashed-line green"></view>
                    <view class="particle green flow-down"></view>
                    <text class="line-label green bottom-label">↓ {{ chargerMetrics.power }}kW</text>
                 </view>

                 <view class="card-inner">
                    <view class="icon-section">
                       <Icon name="ev_station" custom-class="ev-icon" />
                    </view>
                    <text class="card-title">充电 EVSE</text>
                    <text class="main-val">{{ chargerMetrics.power }} <text class="unit">kW</text></text>
                    <text class="sub-val">{{ chargerMetrics.todayCharge }} kWh/日</text>
                    <text class="status-val text-green">{{ chargerMetrics.activeCount }}/{{ chargerMetrics.totalCount }}枪</text>
                 </view>
              </view>

              <!-- Building Load Card (Always present) -->
              <view class="topo-card light-orange">
                 <!-- Connection Line (Up to Bus) -->
                 <view class="line-container vertical up">
                    <view class="dashed-line orange"></view>
                    <view class="particle orange flow-down"></view>
                    <text class="line-label orange bottom-label">↓ {{ buildingData.realtimePowerKw }}kW</text>
                 </view>

                 <view class="card-inner">
                    <view class="icon-section">
                       <Icon name="domain" custom-class="building-icon" />
                    </view>
                    <text class="card-title">楼宇 Load</text>
                    <text class="main-val">{{ buildingData.realtimePowerKw }} <text class="unit">kW</text></text>
                    <text class="sub-val">{{ buildingData.daily.internalMeterKwh }} kWh/日</text>
                    <text class="status-val text-orange">供电中</text>
                 </view>
              </view>
           </view>
        </view>
      </view>

      <!-- 3. Detail Grid -->
      <view class="detail-grid" :class="gridClass">
         
         <!-- Card 1: PV (Always first if present) -->
         <view class="glass-panel detail-card" v-if="config.hasPV">
            <view class="card-header-sm">
               <Icon name="wb_sunny" custom-class="pv-icon" />
               <text class="card-name">光伏 PV</text>
            </view>
            <view class="metric-row">
               <text class="label">PR值</text>
               <text class="val">{{ pvMetrics.pr }}%</text>
            </view>
             <view class="metric-row">
               <text class="label">逆变器</text>
               <text class="val">{{ pvMetrics.inverterCount }}</text>
            </view>
             <view class="metric-row">
               <text class="label">今日发电</text>
               <text class="val">{{ pvMetrics.todayGen }} <text class="unit">kWh</text></text>
            </view>
             <view class="metric-row end">
               <text class="label">状态</text>
               <text class="status-text green">{{ pvMetrics.status }}</text>
            </view>
         </view>

         <!-- Card 2: ESS -->
         <view class="glass-panel detail-card" v-if="config.hasESS">
            <view class="card-header-sm">
               <Icon name="battery_full" custom-class="ess-icon" />
               <text class="card-name">储能 ESS</text>
            </view>
             <view class="metric-row">
               <text class="label">SOC</text>
               <text class="val">{{ batteryMetrics.soc }}%</text>
            </view>
             <view class="metric-row">
               <text class="label">SOH</text>
               <text class="val">{{ batteryMetrics.soh }}%</text>
            </view>
             <view class="metric-row">
               <text class="label">温度</text>
               <text class="val">{{ batteryMetrics.temp }}</text>
            </view>
             <view class="metric-row end">
               <text class="label">策略</text>
               <view class="strategy-badge">{{ batteryMetrics.strategy }}</view>
            </view>
         </view>

         <!-- Card 3: EVSE (Charging) -->
         <view class="glass-panel detail-card" v-if="config.hasEVSE">
            <view class="card-header-sm">
               <Icon name="ev_station" custom-class="ev-icon" />
               <text class="card-name">充电 EVSE</text>
            </view>
             <view class="metric-row">
               <text class="label">利用率</text>
               <text class="val">{{ (chargerMetrics.activeCount / chargerMetrics.totalCount * 100).toFixed(1) }}%</text>
            </view>
             <view class="metric-row">
               <text class="label">今日充电</text>
               <text class="val">{{ chargerMetrics.todayCharge }} <text class="unit">kWh</text></text>
            </view>
             <view class="metric-row">
               <text class="label">订单数</text>
               <text class="val">{{ chargerMetrics.dailyOrders }}</text>
            </view>
             <view class="metric-row end">
               <text class="label">状态</text>
               <text class="status-text green">{{ chargerMetrics.status }}</text>
            </view>
         </view>

         <!-- Card 4: Grid (Always Present) -->
         <view class="glass-panel detail-card">
            <view class="card-header-sm">
               <Icon name="electrical_services" custom-class="grid-icon" />
               <text class="card-name">电网 Grid</text>
            </view>
             <view class="metric-row">
               <text class="label">今日购电</text>
               <text class="val">{{ gridMetrics.todayBuy }} <text class="unit">kWh</text></text>
            </view>
             <view class="metric-row">
               <text class="label">今日上网</text>
               <text class="val">{{ gridMetrics.todaySell }} <text class="unit">kWh</text></text>
            </view>
             <view class="metric-row">
               <text class="label">功率因素</text>
               <text class="val">0.98</text>
            </view>
             <view class="metric-row end">
               <text class="label">状态</text>
               <!-- Dynamic color based on status -->
               <text class="status-text" :class="gridMetrics.status === 'idle' ? 'gray' : 'green'">{{ gridMetrics.status }}</text>
            </view>
         </view>

         <!-- Card 5: Building Supply (Always enabled) -->
         <view class="glass-panel detail-card">
            <view class="card-header-sm">
               <Icon name="domain" custom-class="building-icon" />
               <text class="card-name">建筑供电</text>
            </view>
             <view class="metric-row">
               <text class="label">供电功率</text>
               <text class="val">{{ buildingData.realtimePowerKw }} <text class="unit">kW</text></text>
            </view>
             <view class="metric-row">
               <text class="label">内侧电表</text>
               <text class="val">{{ buildingData.daily.internalMeterKwh }} <text class="unit">kWh</text></text>
            </view>
             <view class="metric-row">
               <text class="label">电网侧电表</text>
               <text class="val">{{ buildingData.daily.gridMeterKwh }} <text class="unit">kWh</text></text>
            </view>
             <view class="metric-row end">
               <text class="label">今日节省</text>
               <text class="val" style="color:#f97316;">¥{{ buildingData.daily.savingsYuan }}</text>
            </view>
         </view>

      </view>

       <view class="bottom-spacer"></view>
    </view>
  </StationLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import StationLayout from '@/components/StationLayout.vue';
import { useStationData } from '@/composables/useStationConfig';
import { getBuildingMeterData } from '@/mockData';
import Icon from '@/components/Icon.vue';

const stationId = ref('883-21'); // Default
const routeName = ref('');

const { 
  stationName,
  stationStatus, 
  config, 
  siteData, 
  weatherData,
  flowData, 
  pvMetrics, 
  batteryMetrics, 
  chargerMetrics,
  gridMetrics
} = useStationData(stationId);

const activeDetailCount = computed(() => {
  let count = 1; // Grid is always present
  if (config.value.hasPV) count++;
  if (config.value.hasESS) count++;
  if (config.value.hasEVSE) count++;
  count++; // Building load is always present
  return count;
});

// 建筑电表数据
const buildingData = computed(() => getBuildingMeterData(stationId.value));

const gridClass = computed(() => {
  const count = activeDetailCount.value;
  if (count === 4) return 'layout-4';
  if (count === 3) return 'layout-3';
  if (count === 2) return 'layout-2';
  return 'layout-1';
});

// Weather Mapping
const weatherMap: Record<string, { label: string; icon: string; class: string }> = {
  sunny: { label: '晴', icon: 'wb_sunny', class: 'yellow' },
  // Map 'cloudy' to a blue/gray style if desired, using 'blue' here for example or custom class
  cloudy: { label: '阴', icon: 'cloud', class: 'blue' }, 
  rainy: { label: '雨', icon: 'water_drop', class: 'blue' },
};

const currentWeather = computed(() => {
  return weatherMap[weatherData.value.weather] || weatherMap['sunny'];
});

const weatherLabel = computed(() => currentWeather.value.label);
const weatherIconName = computed(() => currentWeather.value.icon);
const weatherClass = computed(() => currentWeather.value.class);

onMounted(() => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1] as any;
  if (currentPage?.options?.id) {
    stationId.value = currentPage.options.id;
  }
});
</script>

<style scoped>
.content-scroll {
  padding: 24rpx;
  padding-bottom: 40rpx;
}

.glass-panel {
  background: #FFFFFF; /* High opacity for clean look as per image */
  border-radius: 40rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 32rpx rgba(100, 116, 139, 0.06);
}

/* Station Card */
.station-card {
  padding: 40rpx;
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
}

.station-header {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 32rpx;
}







.station-title {
  flex: 1;
  font-size: 36rpx;
  font-weight: 700;
  color: #0F172A;
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 8rpx;
  background: rgba(16, 185, 129, 0.1);
  padding: 8rpx 20rpx;
  border-radius: 100rpx;
  color: #10b981;
  font-size: 24rpx;
  font-weight: 600;
}
.status-badge.warning {
  background: rgba(245, 158, 11, 0.1);
  color: #F59E0B;
}
.dot {
  width: 12rpx;
  height: 12rpx;
  background: currentColor;
  border-radius: 50%;
}

.station-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  margin-bottom: 32rpx;
}

.info-pill {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 8rpx 24rpx;
  border-radius: 100rpx;
  font-size: 24rpx;
  font-weight: 500;
}

.info-pill.yellow { background: #FFFBEB; color: #f59e0b; }
.info-pill.blue { background: #EFF6FF; color: #3B82F6; }
.info-pill.green { background: #F0FDF4; color: #10b981; }
.info-pill.gray { background: #F1F5F9; color: #64748B; }

.info-pill .icon { font-size: 32rpx; }

/* Topology Card */
.panel-title {
  font-size: 30rpx;
  color: #64748B;
  font-weight: 600;
  margin-bottom: 40rpx;
  display: block;
}

/* Topology Container */
/* Topology Container */
.topo-container {
  display: flex;
  flex-direction: column;
  gap: 120rpx; /* Further increased gap to completely clear labels */
  padding: 40rpx 0;
}

.topo-row {
  display: flex;
  justify-content: center;
  padding: 0 16rpx;
  gap: 16rpx;
}

.topo-row.center-single {
  justify-content: center;
}

.middle-row {
  justify-content: center;
  position: relative;
  height: 90rpx;
  z-index: 10;
  margin: 10rpx 0;
}

/* Base Card Style */
.topo-card {
  flex: 1;
  min-width: 0;
  border-radius: 20rpx;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.topo-card.light-green { background: #F0FDF4; }
.topo-card.light-blue { background: #F0F9FF; }

.card-inner {
  padding: 20rpx 8rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  box-sizing: border-box;
}

/* Icon */
.icon-section .icon {
  font-size: 40rpx;
  margin-bottom: 8rpx;
}
.pv-icon { color: #f59e0b; }
.ess-icon { color: #3b82f6; }
.grid-icon { color: #64748b; }
.ev-icon { color: #10b981; }

/* Text */
.card-title {
  font-size: 22rpx;
  color: #64748B;
  font-weight: 600;
  margin-bottom: 4rpx;
}

.main-val {
  font-size: 32rpx;
  font-weight: 800;
  color: #0F172A;
  margin-bottom: 2rpx;
}
.main-val .unit {
  font-size: 18rpx;
  font-weight: 500;
  margin-left: 2rpx;
}

.sub-val {
  font-size: 18rpx;
  color: #94A3B8;
  margin-bottom: 6rpx;
}

.status-val {
  font-size: 22rpx;
  font-weight: 600;
}
.text-green { color: #10b981; }
.text-blue { color: #3b82f6; }

/* EMS Bus */
.ems-bus-card {
  width: 420rpx;
  height: 90rpx;
  background: #DBEAFE; 
  border-radius: 45rpx;
  border: 4rpx solid #BFDBFE;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  box-shadow: 0 4rpx 12rpx rgba(59, 130, 246, 0.1);
}

.bus-icon-bg {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bus-icon-bg .icon {
  font-family: 'Material Symbols Outlined';
  color: #3B82F6;
  font-size: 32rpx;
}

.bus-title {
  font-size: 26rpx;
  color: #1E3A8A;
  font-weight: 700;
}

.bus-tag {
  padding: 2rpx 12rpx;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 16rpx;
  font-size: 22rpx;
  color: #3B82F6;
  font-weight: 600;
}

/* Connection Lines */
.line-container {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 200rpx; /* Further increased height */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
}

/* Top cards have lines going DOWN to bus */
.line-container.vertical.down {
  bottom: -210rpx; /* Extend further down */
}

/* Bottom cards have lines going UP to bus */
.line-container.vertical.up {
  top: -210rpx; /* Extend further up */
}

/* Dashed Line */
.dashed-line {
  position: absolute;
  width: 4rpx;
  height: 100%;
  border-left: 4rpx dashed;
  opacity: 0.5;
}
.dashed-line.green { border-color: #10b981; }
.dashed-line.blue { border-color: #3b82f6; }

/* Particle */
.particle {
  position: absolute;
  width: 10rpx;
  height: 10rpx;
  border-radius: 50%;
  background: currentColor;
}
.particle.green { color: #10b981; box-shadow: 0 0 6rpx #10b981; }
.particle.blue { color: #3b82f6; box-shadow: 0 0 6rpx #3b82f6; }

/* Animations */
@keyframes flowDown {
  0% { top: 0; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}

@keyframes flowUp {
  0% { top: 100%; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { top: 0; opacity: 0; }
}

.particle.flow-down {
  animation: flowDown 1.5s infinite linear;
}

.particle.flow-up {
  animation: flowUp 1.5s infinite linear;
}

/* Line Labels */
.line-label {
  position: absolute;
  font-size: 18rpx;
  white-space: nowrap;
  font-weight: 700;
  background: #FFF;
  padding: 2rpx 6rpx;
  border-radius: 6rpx;
  z-index: 2;
  box-shadow: 0 2rpx 4rpx rgba(0,0,0,0.05); 
}
.line-label.green { color: #10b981; }
.line-label.blue { color: #3b82f6; }

/* Position label */
/* Move labels closer to their source cards to avoid bus overlap */
.vertical.down .line-label { top: 35%; transform: translate(-50%, -50%); left: 50%; }
.vertical.up .line-label { top: 65%; transform: translate(-50%, -50%); left: 50%; }

.ems-bus-card { margin: 0; }

/* Detail Grid Layouts */
.detail-grid {
  display: grid;
  gap: 24rpx;
  grid-auto-flow: row dense; /* Helps with packing for 3-card layout if different sizes, but here uniform */
}

.detail-grid.layout-4 {
  grid-template-columns: 1fr 1fr;
}

.detail-grid.layout-3 {
  grid-template-columns: 1fr 1fr;
}
/* For 3 elements, 3rd one spans 2 columns */
.detail-grid.layout-3 .detail-card:last-child {
  grid-column: span 2;
}

.detail-grid.layout-2 {
  grid-template-columns: 1fr 1fr;
}

.detail-grid.layout-1 {
  grid-template-columns: 1fr;
}

.detail-card {
  padding: 32rpx;
  display: flex;
  flex-direction: column;
}

.card-header-sm {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 24rpx;
}
.card-name { font-size: 28rpx; font-weight: 700; color: #0F172A; }
.icon.grid-icon { color: #64748B; transform: rotate(90deg); }
.icon.ev-icon { color: #10b981; }
.icon.pv-icon { color: #F59E0B; }
.icon.ess-icon { color: #3B82F6; }

.main-metric {
  margin-bottom: 16rpx;
}
.main-metric .val { font-size: 40rpx; font-weight: 700; color: #0F172A; }
.main-metric .unit { font-size: 24rpx; color: #94A3B8; margin-left: 4rpx; }

.sub-metrics {
  font-size: 22rpx;
  color: #64748B;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.status-text { font-weight: 600; }
.status-text.green { color: #10b981; }

.metric-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 24rpx;
  margin-bottom: 16rpx;
}
.metric-row.end { margin-bottom: 0; }
.metric-row .label { color: #94A3B8; }
.metric-row .val { color: #0F172A; font-weight: 600; }

.strategy-badge {
  background: #EFF6FF;
  color: #3B82F6;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
}

.building-icon { color: #f97316; }

/* Building / Orange theme */
.topo-card.light-orange { background: #FFF7ED; }
.dashed-line.orange { border-color: #f97316; }
.particle.orange { color: #f97316; box-shadow: 0 0 6rpx #f97316; }
.line-label.orange { color: #f97316; }
.text-orange { color: #f97316; }

.bottom-spacer { height: 100rpx; }
.icon { font-family: 'Material Symbols Outlined'; }

/* Carbon Summary Card */
.carbon-summary-header {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 24rpx;
}
.carbon-icon {
  color: #10b981;
  font-size: 36rpx;
}
.carbon-summary-grid {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8fafc;
  padding: 24rpx;
  border-radius: 20rpx;
}
.c-sum-item {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
  flex: 1;
}
.c-sum-item:not(:last-child) {
  border-right: 1px solid #e2e8f0;
  margin-right: 16rpx;
}
.c-sum-label {
  font-size: 20rpx;
  color: #64748b;
}
.c-sum-val-row {
  display: flex;
  align-items: baseline;
  gap: 4rpx;
}
.c-sum-val {
  font-size: 36rpx;
  font-weight: 800;
  color: #0f172a;
}
.c-sum-val.highlight {
  color: #0f172a;
}
.c-sum-val.green {
  color: #10b981;
}
.c-sum-unit {
  font-size: 18rpx;
  color: #94a3b8;
}
</style>
