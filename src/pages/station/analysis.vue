<template>
  <StationLayout :stationId="stationId" :stationName="hookName">
    <view class="analysis-page">
      <!-- Tab Bar -->
      <view class="tab-bar">
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'device' }"
          @click="activeTab = 'device'"
        >
          <Icon name="memory" />
          <text>设备分析</text>
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'financial' }"
          @click="activeTab = 'financial'"
        >
          <Icon name="payments" />
          <text>财务分析</text>
        </view>
      </view>

      <scroll-view class="content-scroll" scroll-y :show-scrollbar="false">
        <!-- Device Analysis Tab -->
        <view v-if="activeTab === 'device'" class="tab-content">
          <!-- Station Status Card - Only for Device Tab -->
          <view class="status-overview-card glass-card">
            <view class="status-col">
              <text class="status-label">通信</text>
              <view class="status-val-row">
                <text class="icon signal-icon">signal_cellular_alt</text>
                <text class="status-value">4G (-80dBm)</text>
              </view>
            </view>
            <view class="status-divider"></view>
            <view class="status-col">
              <text class="status-label">状态</text>
              <view class="status-val-row">
                <text class="icon bolt-icon">bolt</text>
                <text class="status-value">并网运行</text>
              </view>
            </view>
            <view class="status-divider"></view>
            <view class="status-col">
              <text class="status-label">告警</text>
              <view class="status-val-row">
                <text class="icon alarm-icon">notifications</text>
                <text class="status-value result-green">0</text>
              </view>
            </view>
          </view>

          <!-- Device Selector -->
          <view class="device-selector-bar">
            <view 
              v-for="device in deviceTypes" 
              :key="device.key"
              class="device-selector-chip"
              :class="{ active: activeDevice === device.key }"
              @click="activeDevice = device.key"
            >
              <Icon :name="device.icon" />
              <text>{{ device.label }}</text>
            </view>
          </view>

          <!-- Storage Analysis Views -->
          <view v-if="activeDevice === 'battery'">
            <!-- Cell Consistency Card -->
            <view class="glass-card analysis-card">
              <view class="card-header">
                <view class="header-title-row">
                   <text class="icon header-icon bar-chart-icon">bar_chart</text>
                   <text class="card-title">电芯一致性监测</text>
                </view>
              </view>
              
              <view class="consistency-chart-container">
                <view class="consistency-range-bar">
                  <!-- Min Label -->
                  <view class="label-group min-label">
                    <text class="label-text">Min</text>
                    <text class="value-text">3.21V</text>
                  </view>
                  
                  <!-- Delta Indicator -->
                  <view class="delta-badge">
                    <text class="delta-icon">△</text>
                    <text>0.05V</text>
                  </view>
                  
                  <!-- Max Label -->
                  <view class="label-group max-label">
                    <text class="label-text">Max</text>
                    <text class="value-text">3.26V</text>
                  </view>
                </view>
                
                <text class="consistency-status">压差正常 (阈值 0.1V)</text>
              </view>
            </view>

            <!-- Temperature Heatmap Card -->
            <view class="glass-card analysis-card">
              <view class="card-header">
                <view class="header-title-row">
                   <text class="icon header-icon temp-icon">thermostat</text>
                   <text class="card-title">电池温度热力图</text>
                </view>
                <view class="header-stat">
                  <text>热点: </text>
                  <text class="hotspot-count">3</text>
                </view>
              </view>

              <!-- Temp Stats -->
              <view class="temp-stats-row">
                <view class="temp-stat-item">
                  <text class="stat-label">最低</text>
                  <text class="stat-value cyan">24.5°C</text>
                </view>
                <view class="temp-stat-item">
                  <text class="stat-label">平均</text>
                  <text class="stat-value black-bold">29.8°C</text>
                </view>
                <view class="temp-stat-item">
                  <text class="stat-label">最高</text>
                  <text class="stat-value red">51.2°C</text>
                </view>
              </view>

              <!-- Heatmap Grid -->
              <view class="heatmap-grid">
                <view 
                  v-for="(temp, index) in cellTemps" 
                  :key="index" 
                  class="heatmap-cell"
                  :class="getTempClass(temp)"
                ></view>
              </view>
              
              <view class="heatmap-legend">
                 <view class="legend-item"><view class="legend-color cool"></view><text>冷</text></view>
                 <view class="legend-item"><view class="legend-color normal"></view><text>正常</text></view>
                 <view class="legend-item"><view class="legend-color warm"></view><text>温</text></view>
                 <view class="legend-item"><view class="legend-color hot"></view><text>热</text></view>
                 <text class="legend-hint">(滑动查看详情)</text>
              </view>
            </view>
          </view>


          <!-- PV Analysis Views -->
          <view v-if="activeDevice === 'pv'">
            <!-- PV System Overview -->
            <view class="glass-card pv-overview-card">
              <view class="card-header">
                <view class="header-title-row">
                   <text class="icon header-icon pv-icon">solar_power</text>
                   <text class="card-title">光伏系统概览</text>
                </view>
              </view>
              
              <view class="pv-overview-grid">
                <view class="pv-stat-item">
                  <text class="pv-stat-label">总装机</text>
                  <view class="pv-stat-value-row">
                    <text class="pv-stat-value">180.4</text>
                    <text class="pv-unit">kWp</text>
                  </view>
                </view>
                <view class="pv-stat-item">
                  <text class="pv-stat-label">当前功率</text>
                  <view class="pv-stat-value-row">
                    <text class="pv-stat-value blue">90.2</text>
                    <text class="pv-unit">kW</text>
                  </view>
                </view>
                <view class="pv-stat-item">
                  <text class="pv-stat-label">PR值</text>
                  <view class="pv-stat-value-row">
                    <text class="pv-stat-value green">85.2</text>
                    <text class="pv-unit">%</text>
                  </view>
                </view>
              </view>
            </view>

             <!-- Inverter List -->
            <view class="glass-card inverter-list-card">
              <view class="card-header">
                <view class="header-title-row">
                   <text class="icon header-icon inverter-icon">bolt</text>
                   <text class="card-title">逆变器列表</text>
                </view>
                <view class="header-stat online-stat">
                  <text>在线 2/2</text>
                </view>
              </view>
              
              <view class="inverter-list">
                <view class="inverter-item" v-for="i in 2" :key="i">
                  <view class="inv-left">
                    <view class="inv-icon-bg">
                       <Icon name="bolt" custom-class="inv-icon" />
                    </view>
                    <view class="inv-info">
                      <text class="inv-name">逆变器 #{{i}}</text>
                      <text class="inv-status">运行中</text>
                    </view>
                  </view>
                  <view class="inv-right">
                    <text class="inv-power">18.0 kW</text>
                    <text class="inv-temp">IGBT {{ (71 - i * 0.5).toFixed(1) }}°C</text>
                  </view>
                </view>
              </view>
            </view>

            <!-- DC/AC Parameters -->
            <view class="params-grid">
              <!-- DC Side -->
              <view class="glass-card param-card">
                <view class="param-header">
                  <text class="icon param-icon amber">solar_power</text>
                  <text class="param-title">DC 直流侧</text>
                </view>
                <view class="param-list">
                  <view class="param-row">
                    <text class="param-label">电压</text>
                    <text class="param-value">680V</text>
                  </view>
                  <view class="param-row">
                    <text class="param-label">电流</text>
                    <text class="param-value">135A</text>
                  </view>
                  <view class="param-row">
                    <text class="param-label">功率</text>
                    <text class="param-value primary">90.2kW</text>
                  </view>
                </view>
              </view>
              
              <!-- AC Side -->
              <view class="glass-card param-card">
                <view class="param-header">
                  <text class="icon param-icon green">electric_meter</text>
                  <text class="param-title">AC 交流侧</text>
                </view>
                <view class="param-list">
                  <view class="param-row">
                    <text class="param-label">电压</text>
                    <text class="param-value">380V</text>
                  </view>
                  <view class="param-row">
                    <text class="param-label">频率</text>
                    <text class="param-value">50.0Hz</text>
                  </view>
                  <view class="param-row">
                    <text class="param-label">功率因数</text>
                    <text class="param-value green">0.99</text>
                  </view>
                </view>
              </view>
            </view>
          </view>
          
          <!-- Charger Analysis View -->
          <view v-else-if="activeDevice === 'charger'">
             <!-- Filter Tags removed -->

             <!-- Charger Grid Card -->
             <view class="glass-card charger-grid-card">
               <view class="charger-grid-new">
                 <view 
                   v-for="charger in chargerList" 
                   :key="charger.id" 
                   class="charger-cell"
                   :class="charger.status"
                 >
                   <text class="charger-num">{{ String(charger.id).padStart(2, '0') }}</text>
                   <text v-if="charger.status === 'charging'" class="charger-percent">{{ charger.percent }}%</text>
                   <text v-else-if="charger.status === 'fault'" class="charger-warn-icon">⚠️</text>
                 </view>
               </view>
               
               <!-- Legend -->
               <view class="charger-legend-row">
                   <view class="charger-legend-item"><view class="legend-circle green"></view><text>空闲</text></view>
                   <view class="charger-legend-item"><view class="legend-circle blue"></view><text>充电中</text></view>
                   <view class="charger-legend-item"><view class="legend-circle red"></view><text>故障</text></view>
                   <view class="charger-legend-item"><view class="legend-circle gray"></view><text>离线</text></view>
               </view>
             </view>
          </view>

          <!-- Chart Card -->
          <view class="glass-card chart-card">
            <view class="card-header">
              <text class="card-title">{{ powerTitle }}</text>
              <view class="time-selector">
                <text 
                  class="time-option" 
                  :class="{ active: powerTimeRange === 'day' }"
                  @click="powerTimeRange = 'day'"
                >日</text>
                <text 
                  class="time-option" 
                  :class="{ active: powerTimeRange === 'week' }"
                  @click="powerTimeRange = 'week'"
                >周</text>
                <text 
                  class="time-option" 
                  :class="{ active: powerTimeRange === 'month' }"
                  @click="powerTimeRange = 'month'"
                >月</text>
              </view>
            </view>
            <!-- 简化图表: 使用 canvas 或 SVG 实现 -->
            <view class="chart-placeholder">
              <view class="chart-bars">
                <view 
                  v-for="(value, index) in powerChartData" 
                  :key="index" 
                  class="chart-bar"
                  :style="{ height: value + '%' }"
                ></view>
              </view>
              <view class="chart-labels">
                <text v-for="(label, idx) in powerChartLabels" :key="idx">{{ label }}</text>
              </view>
            </view>
          </view>

          <!-- Device Stats Grid -->
          <view class="stats-grid">
            <view class="glass-card stat-card">
              <text class="stat-label">今日发电量</text>
              <text class="stat-value">1,856<text class="unit">kWh</text></text>
              <view class="stat-trend up">
                <Icon name="trending_up" />
                <text>+12%</text>
              </view>
            </view>
            <view class="glass-card stat-card">
              <text class="stat-label">累计发电量</text>
              <text class="stat-value">245.8<text class="unit">MWh</text></text>
            </view>
            <view class="glass-card stat-card">
              <text class="stat-label">平均效率</text>
              <text class="stat-value">18.5<text class="unit">%</text></text>
            </view>
            <view class="glass-card stat-card">
              <text class="stat-label">峰值功率</text>
              <text class="stat-value">480<text class="unit">kW</text></text>
            </view>
          </view>
        </view>

        <!-- Financial Analysis Tab -->
        <view v-if="activeTab === 'financial'" class="tab-content">

          <!-- Revenue Summary -->
          <view class="glass-card revenue-card">
            <view class="revenue-header">
              <view>
                <text class="revenue-label">年度总收益</text>
                <text class="revenue-value">¥ {{ stationFinancialData.revenueBreakdown.yearly.total.toLocaleString() }}</text>
              </view>
              <view class="revenue-trend" :class="stationFinancialData.header.monthOverMonth >= 0 ? 'up' : 'down'">
                <Icon :name="stationFinancialData.header.monthOverMonth >= 0 ? 'trending_up' : 'trending_down'" />
                <text>{{ stationFinancialData.header.monthOverMonth >= 0 ? '+' : '' }}{{ stationFinancialData.header.monthOverMonth }}% vs 去年</text>
              </view>
            </view>
            <view class="revenue-stats">
              <view class="rev-stat">
                <text class="rev-stat-label">今日收益</text>
                <text class="rev-stat-value">¥ {{ stationFinancialData.revenueBreakdown.daily.total.toLocaleString() }}</text>
              </view>
              <view class="rev-stat">
                <text class="rev-stat-label">CO₂减排</text>
                <text class="rev-stat-value">{{ stationFinancialData.header.co2Reduction }} 吨</text>
              </view>
            </view>
          </view>

          <!-- Key Metrics Bento -->
          <view class="bento-grid">
            <view class="glass-card bento-item">
              <text class="bento-label">投资回报率</text>
              <text class="bento-value">{{ stationFinancialData.keyMetrics.roi }}<text class="unit">%</text></text>
              <text class="bento-sub">回收期: {{ stationFinancialData.keyMetrics.staticPayback }}年</text>
            </view>
            <view class="glass-card bento-item">
              <text class="bento-label">光伏自用率</text>
              <text class="bento-value">{{ stationFinancialData.keyMetrics.pvSelfUseRate }}<text class="unit">%</text></text>
            </view>
            <view class="glass-card bento-item" v-if="config.hasEVSE">
              <text class="bento-label">充电利用率</text>
              <text class="bento-value">{{ stationFinancialData.keyMetrics.avgChargerUtilization || '--' }}<text class="unit" v-if="stationFinancialData.keyMetrics.avgChargerUtilization">%</text></text>
            </view>
            <view class="glass-card bento-item" v-if="config.hasESS">
              <text class="bento-label">电池循环</text>
              <text class="bento-value">{{ stationFinancialData.keyMetrics.batteryCycles || '--' }}</text>
              <text class="bento-sub" v-if="stationFinancialData.keyMetrics.batteryCycles">健康度: 98%</text>
            </view>
          </view>

          <!-- Revenue Breakdown -->
          <view class="glass-card savings-card">
            <view class="savings-header">
              <text class="card-title">收益构成分析</text>
              <view class="period-toggle">
                <text 
                  class="period-btn" 
                  :class="{ active: revenuePeriod === 'daily' }"
                  @click="revenuePeriod = 'daily'"
                >日</text>
                <text 
                  class="period-btn" 
                  :class="{ active: revenuePeriod === 'monthly' }"
                  @click="revenuePeriod = 'monthly'"
                >月</text>
                <text 
                  class="period-btn" 
                  :class="{ active: revenuePeriod === 'yearly' }"
                  @click="revenuePeriod = 'yearly'"
                >年</text>
              </view>
            </view>
            <view class="savings-list">
              <!-- 充电服务费收入 -->
              <view v-if="config.hasEVSE" class="saving-item">
                <view class="saving-icon blue">
                  <Icon name="ev_station" />
                </view>
                <view class="saving-info">
                  <text class="saving-label">充电服务费收入</text>
                  <text class="saving-value">¥ {{ currentRevenue.chargingServiceFee.toLocaleString() }}</text>
                </view>
                <text class="saving-percent">{{ revenueBarWidths.chargingService }}%</text>
              </view>
              <!-- 峰谷套利收入 -->
              <view v-if="config.hasESS" class="saving-item">
                <view class="saving-icon yellow">
                  <Icon name="bolt" />
                </view>
                <view class="saving-info">
                  <text class="saving-label">峰谷电价套利收入</text>
                  <text class="saving-value">¥ {{ currentRevenue.peakValleyArbitrage.toLocaleString() }}</text>
                </view>
                <text class="saving-percent">{{ revenueBarWidths.peakValley }}%</text>
              </view>
              <!-- 光伏自用节省 -->
              <view v-if="config.hasPV" class="saving-item">
                <view class="saving-icon green">
                  <Icon name="solar_power" />
                </view>
                <view class="saving-info">
                  <text class="saving-label">光伏自用节省电费</text>
                  <text class="saving-value">¥ {{ currentRevenue.pvSelfUseSavings.toLocaleString() }}</text>
                </view>
                <text class="saving-percent">{{ revenueBarWidths.pvSelfUse }}%</text>
              </view>
              <!-- 光伏余电上网 -->
              <view v-if="config.hasPV" class="saving-item">
                <view class="saving-icon cyan">
                  <Icon name="power" />
                </view>
                <view class="saving-info">
                  <text class="saving-label">光伏余电上网收入</text>
                  <text class="saving-value">¥ {{ currentRevenue.pvGridExport.toLocaleString() }}</text>
                </view>
                <text class="saving-percent">{{ revenueBarWidths.pvGridExport }}%</text>
              </view>
            </view>
            <!-- 合计 -->
            <view class="savings-total">
              <text class="total-label">合计</text>
              <text class="total-value">¥ {{ currentRevenue.total.toLocaleString() }}</text>
            </view>
          </view>

          <!-- Revenue Chart -->
          <view class="glass-card chart-card">
            <view class="chart-header">
              <text class="card-title">收支与利润趋势</text>
              <view class="chart-toggle">
                <view 
                  class="toggle-btn" 
                  :class="{ active: chartView === 'monthly' }"
                  @click="chartView = 'monthly'"
                >
                  <text>月度</text>
                </view>
                <view 
                  class="toggle-btn" 
                  :class="{ active: chartView === 'yearly' }"
                  @click="chartView = 'yearly'"
                >
                  <text>年度</text>
                </view>
              </view>
            </view>
            <view class="chart-legend">
              <view class="legend-item">
                <view class="legend-dot income"></view>
                <text>收入</text>
              </view>
              <view class="legend-item">
                <view class="legend-dot expense"></view>
                <text>支出</text>
              </view>
              <view class="legend-item">
                <view class="legend-line profit"></view>
                <text>累计净收益</text>
              </view>
            </view>
            <view class="chart-area">
              <!-- Tooltip -->
              <view v-if="selectedMonth !== null" class="chart-tooltip" :style="{ left: tooltipX }">
                <text class="tooltip-profit">¥{{ currentChartData[selectedMonth].profit.toLocaleString() }}</text>
              </view>
              <!-- Bars -->
              <view class="chart-bars">
                <view v-for="(item, index) in currentChartData" :key="index" class="bar-group">
                  <view class="bars-wrapper">
                    <view class="bar income" :style="{ height: (item.income / maxIncome * 100) + '%' }"></view>
                    <view class="bar expense" :style="{ height: (item.expense / maxIncome * 100) + '%' }"></view>
                  </view>
                  <text class="bar-label">{{ item.label }}</text>
                </view>
              </view>
              <!-- Profit Line -->
              <svg class="profit-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polyline 
                  :points="profitLinePoints" 
                  fill="none" 
                  stroke="#10b981" 
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <!-- Profit Points -->
              <view class="profit-points">
                <view 
                  v-for="(item, index) in currentChartData" 
                  :key="index" 
                  class="profit-point"
                  :class="{ active: selectedMonth === index }"
                  :style="getPointStyle(index)"
                  @click="selectMonth(index)"
                ></view>
              </view>
            </view>
          </view>
        </view>

        <view class="bottom-spacer"></view>
      </scroll-view>
    </view>
  </StationLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import StationLayout from '@/components/StationLayout.vue';
import { useStationData } from '@/composables/useStationConfig';
import { getStationFinancialData, getStationDeviceData } from '@/mockData';
import Icon from '@/components/Icon.vue';

const stationId = ref('883-21');
const routeName = ref('');

// Use hook
const { stationName: hookName, availableTabs, config } = useStationData(stationId);

const activeTab = ref<'device' | 'financial'>('device');
const activeDevice = ref('pv');

// Dynamic device types from hook
const deviceTypes = computed(() => availableTabs.value);

// Auto-select first available device
watch(deviceTypes, (list) => {
    if (list.length > 0 && !list.find(d => d.key === activeDevice.value)) {
        activeDevice.value = list[0].key;
    }
}, { immediate: true });

const currentDeviceLabel = computed(() => {
  return deviceTypes.value.find(d => d.key === activeDevice.value)?.label || '';
});

const currentDeviceIcon = computed(() => {
  return deviceTypes.value.find(d => d.key === activeDevice.value)?.icon || '';
});

const deviceMetrics = computed(() => {
  const metrics: any = {
    pv: { efficiency: 18.5, uptime: 99.9, alerts: 0 },
    battery: { efficiency: 94.2, uptime: 99.8, alerts: 1 },
    charger: { efficiency: 96.5, uptime: 97.5, alerts: 3 }
  };
  return metrics[activeDevice.value] || { efficiency: 0, uptime: 0, alerts: 0 };
});

// 功率曲线图表数据逻辑
const powerTimeRange = ref<'day' | 'week' | 'month'>('day');

const powerTitle = computed(() => {
  const map = { day: '今日', week: '近7天', month: '近30天' };
  return `功率曲线 (${map[powerTimeRange.value]})`;
});

const powerChartData = computed(() => {
  if (powerTimeRange.value === 'week') {
    // 7天数据
    return [45, 60, 75, 80, 65, 55, 70];
  }
  if (powerTimeRange.value === 'month') {
    // 30天模拟数据
    return Array.from({ length: 30 }, () => 30 + Math.random() * 60);
  }
  // 日数据
  return [20, 15, 10, 8, 25, 45, 70, 85, 90, 88, 75, 60, 55, 65, 80, 85, 78, 65, 45, 30, 25, 20, 18, 15];
});

const powerChartLabels = computed(() => {
  if (powerTimeRange.value === 'week') {
    return ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  }
  if (powerTimeRange.value === 'month') {
    return ['1日', '8日', '15日', '22日', '29日'];
  }
  return ['00:00', '06:00', '12:00', '18:00', '24:00'];
});

// 简化的图表数据 (已废弃，保留兼容)
const chartData = ref([]);

const monthlyData = ref([
  { month: '1月', income: 45, expense: 30 },
  { month: '2月', income: 55, expense: 35 },
  { month: '3月', income: 70, expense: 40 },
  { month: '4月', income: 60, expense: 45 },
  { month: '5月', income: 80, expense: 50 },
  { month: '6月', income: 65, expense: 25 }
]);

// Chart view toggle
const chartView = ref<'monthly' | 'yearly'>('monthly');

// 根据站点ID获取财务分析数据
const stationFinancialData = computed(() => getStationFinancialData(stationId.value));
const stationDeviceData = computed(() => getStationDeviceData(stationId.value));

// 从站点数据生成图表数据格式
const monthlyChartData = computed(() => 
  stationFinancialData.value.monthlyData.map(d => ({
    label: d.month,
    income: d.income,
    expense: d.expense,
    profit: d.cumulativeProfit
  }))
);

const yearlyChartData = computed(() => 
  stationFinancialData.value.yearlyData.map(d => ({
    label: d.year,
    income: d.income,
    expense: d.expense,
    profit: d.cumulativeProfit
  }))
);

const currentChartData = computed(() => 
  chartView.value === 'monthly' ? monthlyChartData.value : yearlyChartData.value
);

// 本月收益（取最后一个月的 income）
const latestMonthIncome = computed(() => {
  const data = stationFinancialData.value.monthlyData;
  return data.length > 0 ? data[data.length - 1].income : 0;
});

// 收益构成分析 - 时间周期切换
const revenuePeriod = ref<'daily' | 'monthly' | 'yearly'>('monthly');

// 当前周期的收益数据
const currentRevenue = computed(() => {
  const breakdown = stationFinancialData.value.revenueBreakdown;
  return breakdown[revenuePeriod.value];
});

// 时间周期标签
const revenuePeriodLabel = computed(() => {
  const labels = { daily: '今日', monthly: '本月', yearly: '年度' };
  return labels[revenuePeriod.value];
});

// 收益条形图宽度计算（各项占总收益的百分比）
const revenueBarWidths = computed(() => {
  const revenue = currentRevenue.value;
  const total = revenue.total || 1; // 避免除以0
  return {
    chargingService: Math.round((revenue.chargingServiceFee / total) * 100),
    peakValley: Math.round((revenue.peakValleyArbitrage / total) * 100),
    pvSelfUse: Math.round((revenue.pvSelfUseSavings / total) * 100),
    pvGridExport: Math.round((revenue.pvGridExport / total) * 100),
  };
});

const maxIncome = computed(() => 
  Math.max(...currentChartData.value.map(d => d.income))
);

const maxProfit = computed(() => 
  Math.max(...currentChartData.value.map(d => d.profit))
);

// Profit line chart
const selectedMonth = ref<number | null>(null);

const tooltipX = computed(() => {
  if (selectedMonth.value === null) return '0';
  const count = currentChartData.value.length;
  return ((selectedMonth.value + 0.5) / count * 100) + '%';
});

const profitLinePoints = computed(() => {
  const data = currentChartData.value;
  const count = data.length;
  return data.map((item, index) => {
    const x = (index + 0.5) / count * 100;
    // Y坐标：从底部向上计算，profit越大Y越小
    const yPercent = item.profit / maxProfit.value * 70; // 使用70%的高度
    const y = 100 - yPercent - 15; // 留出底部空间给标签
    return `${x},${y}`;
  }).join(' ');
});

const getPointStyle = (index: number) => {
  const data = currentChartData.value;
  const count = data.length;
  const x = (index + 0.5) / count * 100;
  // 与折线保持一致的计算
  const yPercent = data[index].profit / maxProfit.value * 70;
  return {
    left: x + '%',
    bottom: (yPercent + 15) + '%' // 从底部计算
  };
};

const selectMonth = (index: number) => {
  selectedMonth.value = selectedMonth.value === index ? null : index;
};

// Heatmap Data (96 cells)
const cellTemps = ref(Array.from({ length: 96 }, (_, i) => {
    // Generate some random temperatures with a few hotspots
    if (i === 35 || i === 42 || i === 81) return 48 + Math.random() * 5; // Hot
    if (Math.random() > 0.8) return 36 + Math.random() * 5; // Warm
    if (Math.random() > 0.8) return 24 + Math.random() * 2; // Cool
    return 28 + Math.random() * 5; // Normal
}));

const getTempClass = (temp: number) => {
    if (temp >= 46) return 'hot';
    if (temp >= 36) return 'warm';
    if (temp >= 28) return 'normal';
    return 'cool';
};

// Charger list data matching design
const chargerList = ref([
  { id: 1, status: 'charging', percent: 45 },
  { id: 2, status: 'idle' },
  { id: 3, status: 'charging', percent: 72 },
  { id: 4, status: 'charging', percent: 28 },
  { id: 5, status: 'fault' },
  { id: 6, status: 'idle' },
  { id: 7, status: 'charging', percent: 55 },
  { id: 8, status: 'offline' },
  { id: 9, status: 'idle' },
  { id: 10, status: 'charging', percent: 88 },
  { id: 11, status: 'fault' },
  { id: 12, status: 'idle' },
]);

onMounted(() => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1] as any;
  if (currentPage?.options?.id) {
    stationId.value = currentPage.options.id;
  }
  if (currentPage?.options?.name) {
    routeName.value = decodeURIComponent(currentPage.options.name);
  }
});
</script>

<style scoped>
.analysis-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
}

/* Tab Bar */
.tab-bar {
  display: flex;
  padding: 16rpx 24rpx;
  gap: 16rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  padding: 20rpx;
  border-radius: 20rpx;
  font-size: 28rpx;
  color: #64748b;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid transparent;
  transition: all 0.2s;
}

.tab-item.active {
  background: #0f172a;
  color: #fff;
}

.tab-item .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
}

/* Station Status Card */
.status-overview-card {
  margin: 24rpx;
  margin-bottom: 0;
  padding: 24rpx;
  display: flex;
  align-items: center;
  background: #FFFFFF !important; /* Force white as per design */
}

.status-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}

.status-label {
  font-size: 24rpx;
  color: #94a3b8;
}

.status-val-row {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.status-value {
  font-size: 28rpx;
  font-weight: 600;
  color: #0f172a;
}

.result-green { color: #22c55e; }

.status-divider {
  width: 1px;
  height: 40rpx;
  background: #cbd5e1;
}

.signal-icon { color: #22c55e; font-size: 32rpx; }
.bolt-icon { color: #3b82f6; font-size: 32rpx; }
.alarm-icon { color: #94a3b8; font-size: 32rpx; }

.content-scroll {
  flex: 1;
  padding: 24rpx;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
}

.tab-content {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

/* Device Selector Bar */
.device-selector-bar {
  display: flex;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(16px);
  border-radius: 100rpx;
  padding: 8rpx;
  gap: 0;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.device-selector-chip {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  padding: 20rpx 24rpx;
  border-radius: 100rpx;
  font-size: 28rpx;
  color: #64748b;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.device-selector-chip.active {
  background: #fff;
  color: #0f172a;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.device-selector-chip .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
}

.device-selector-chip.active .icon {
  color: #0f172a;
}

/* PV Overview Card */
.pv-overview-card {
  padding: 32rpx;
  background: #fff !important;
  margin-bottom: 28rpx;
}

.header-icon.pv-icon {
  color: #f59e0b;
  font-size: 44rpx;
}

.pv-overview-grid {
  display: flex;
  justify-content: space-around;
  margin-top: 32rpx;
  padding-top: 24rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.pv-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.pv-stat-label {
  font-size: 24rpx;
  color: #94a3b8;
}

.pv-stat-value-row {
  display: flex;
  align-items: baseline;
  gap: 4rpx;
}

.pv-stat-value {
  font-size: 44rpx;
  font-weight: 700;
  color: #0f172a;
}

.pv-stat-value.blue {
  color: #3b82f6;
}

.pv-stat-value.green {
  color: #22c55e;
}

.pv-unit {
  font-size: 24rpx;
  color: #94a3b8;
  font-weight: 500;
}

/* Inverter List Card */
.inverter-list-card {
  padding: 32rpx;
  background: #fff !important;
  margin-bottom: 28rpx;
}

.header-icon.inverter-icon {
  color: #3b82f6;
  font-size: 40rpx;
}

.online-stat {
  font-size: 26rpx;
  color: #64748b;
}

.inverter-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-top: 24rpx;
}

.inverter-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.inverter-item:last-child {
  border-bottom: none;
}

.inv-left {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.inv-icon-bg {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #dcfce7, #bbf7d0);
  display: flex;
  align-items: center;
  justify-content: center;
}

.inv-icon {
  font-size: 36rpx;
  color: #22c55e;
}

.inv-info {
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.inv-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #0f172a;
}

.inv-status {
  font-size: 24rpx;
  color: #f59e0b;
  font-weight: 500;
}

.inv-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4rpx;
}

.inv-power {
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
}

.inv-temp {
  font-size: 24rpx;
  color: #94a3b8;
}

/* Glass Card */
.glass-card {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  border-radius: 28rpx;
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
}

/* Summary Card */
.summary-card {
  padding: 28rpx;
}

.summary-header {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 24rpx;
}

.summary-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.summary-icon.pv {
  background: linear-gradient(135deg, #34d399, #10b981);
}

.summary-icon.battery {
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
}

.summary-icon.charger {
  background: linear-gradient(135deg, #a78bfa, #8b5cf6);
}

.summary-icon .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 44rpx;
  color: #fff;
}

.summary-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
}

.summary-status {
  font-size: 24rpx;
  color: #16a34a;
}

.summary-metrics {
  display: flex;
  justify-content: space-around;
  padding-top: 20rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.metric {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.metric-value {
  font-size: 40rpx;
  font-weight: 700;
  color: #0f172a;
}

.metric-value .unit {
  font-size: 24rpx;
  color: #94a3b8;
  margin-left: 4rpx;
}

.metric-label {
  font-size: 22rpx;
  color: #64748b;
  margin-top: 4rpx;
}

.metric-divider {
  width: 1px;
  background: rgba(0, 0, 0, 0.08);
}

/* Chart Card */
.chart-card {
  padding: 28rpx;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.chart-toggle {
  display: flex;
  background: rgba(0, 0, 0, 0.05);
  padding: 6rpx;
  border-radius: 16rpx;
}

.toggle-btn {
  padding: 12rpx 24rpx;
  font-size: 24rpx;
  color: #64748b;
  border-radius: 12rpx;
}

.toggle-btn.active {
  background: #fff;
  color: #0f172a;
  font-weight: 600;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.chart-legend {
  display: flex;
  gap: 24rpx;
  margin-bottom: 20rpx;
}

.chart-legend .legend-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 22rpx;
  color: #64748b;
}

.legend-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
}

.legend-dot.income {
  background: #3b82f6;
}

.legend-dot.expense {
  background: #cbd5e1;
}

.legend-line {
  width: 24rpx;
  height: 4rpx;
  border-radius: 2rpx;
  background: #10b981;
}

/* Time Selector */
.time-selector {
  display: flex;
  background: rgba(0, 0, 0, 0.05);
  padding: 6rpx;
  border-radius: 16rpx;
}

.time-option {
  padding: 8rpx 24rpx;
  font-size: 24rpx;
  color: #64748b;
  border-radius: 12rpx;
  transition: all 0.2s;
}

.time-option.active {
  background: #fff;
  color: #0f172a;
  font-weight: 600;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

/* Missing Chart Styles */
.chart-placeholder {
  height: 320rpx;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.chart-bars {
  flex: 1;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8rpx;
  padding-bottom: 16rpx;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(to top, #3b82f6, #60a5fa);
  border-radius: 6rpx 6rpx 0 0;
  min-height: 8rpx;
  transition: height 0.3s ease;
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 8rpx;
  font-size: 20rpx;
  color: #94a3b8;
}

.chart-area {
  height: 320rpx;
  position: relative;
  overflow: hidden;
}

/* Bars */


.bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bars-wrapper {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 4rpx;
  width: 100%;
  justify-content: center;
}

.bar-group .bar {
  width: 24rpx;
  border-radius: 6rpx 6rpx 0 0;
  min-height: 8rpx;
}

.bar-group .bar.income {
  background: linear-gradient(to top, #3b82f6, #60a5fa);
}

.bar-group .bar.expense {
  background: #cbd5e1;
}

.bar-label {
  font-size: 20rpx;
  color: #94a3b8;
  margin-top: 8rpx;
}

/* Profit Line */
.profit-svg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 40rpx;
  pointer-events: none;
  z-index: 5;
}

.profit-points {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 40rpx;
  z-index: 10;
}

.profit-point {
  position: absolute;
  width: 16rpx;
  height: 16rpx;
  background: #10b981;
  border: 3rpx solid #fff;
  border-radius: 50%;
  box-shadow: 0 2rpx 8rpx rgba(16, 185, 129, 0.4);
  transform: translate(-50%, 50%);
  cursor: pointer;
}

.profit-point.active {
  width: 24rpx;
  height: 24rpx;
  box-shadow: 0 0 0 6rpx rgba(16, 185, 129, 0.2);
}

/* Tooltip */
.chart-tooltip {
  position: absolute;
  top: -10rpx;
  transform: translateX(-50%);
  background: #0f172a;
  color: #fff;
  padding: 12rpx 20rpx;
  border-radius: 12rpx;
  z-index: 20;
  white-space: nowrap;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.2);
}

.tooltip-month {
  display: block;
  font-size: 20rpx;
  color: #94a3b8;
}

.tooltip-profit {
  display: block;
  font-size: 24rpx;
  font-weight: 700;
  color: #10b981;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.card-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #0f172a;
}

/* Storage View Styles */
.analysis-card {
  padding: 32rpx;
  min-height: 200rpx;
  margin-bottom: 24rpx;
}

.header-title-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.header-icon {
  font-size: 40rpx;
}

.header-icon.bar-chart-icon { color: #06b6d4; }
.header-icon.temp-icon { color: #f97316; }

.consistency-chart-container {
  margin-top: 24rpx;
  position: relative;
}

.consistency-bar-wrapper {
  position: relative;
  width: 100%;
}

.consistency-range-bar {
  height: 90rpx;
  width: 100%;
  background: linear-gradient(90deg, #22d3ee 0%, #10b981 100%);
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24rpx;
  box-sizing: border-box;
  position: relative;
}

.label-group {
  display: flex;
  flex-direction: column;
  z-index: 2;
}
.label-group.min-label { align-items: flex-start; }
.label-group.max-label { align-items: flex-end; }

.label-text {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.85);
}
.value-text {
  font-size: 36rpx;
  font-weight: 700;
  color: #fff;
}

.delta-indicator {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
}

.delta-badge {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(8px);
  padding: 8rpx 28rpx;
  border-radius: 100rpx;
  display: flex;
  align-items: center;
  gap: 6rpx;
  color: #fff;
  font-size: 28rpx;
  font-weight: 600;
  border: 1.5px solid rgba(255, 255, 255, 0.5);
}

.delta-icon { font-size: 20rpx; }

.consistency-status {
  display: block;
  text-align: center;
  font-size: 24rpx;
  color: #94a3b8;
  margin-top: 16rpx;
}

/* Heatmap Styles */
.header-stat {
  font-size: 24rpx;
  color: #64748b;
}

.hotspot-count {
  color: #ef4444;
  font-weight: 700;
  margin-left: 4rpx;
}

.temp-stats-row {
  display: flex;
  justify-content: space-between;
  margin: 24rpx 0;
  padding: 0 16rpx;
}

.temp-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}

.temp-stat-item .stat-label {
  font-size: 24rpx;
  color: #94a3b8;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 700;
}
.stat-value.cyan { color: #06b6d4; }
.stat-value.black-bold { color: #0f172a; font-size: 40rpx; }
.stat-value.red { color: #ef4444; }

.heatmap-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 4rpx;
  margin-bottom: 24rpx;
}

.heatmap-cell {
  aspect-ratio: 1;
  border-radius: 6rpx;
  border: 1.5px solid rgba(255, 255, 255, 0.6);
}

.heatmap-cell.cool { background: #22d3ee; }
.heatmap-cell.normal { background: #10b981; }
.heatmap-cell.warm { background: #f59e0b; }
.heatmap-cell.hot { background: #fb7185; }

.heatmap-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24rpx;
  font-size: 22rpx;
  color: #64748b;
  margin-top: 16rpx;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.legend-color {
  width: 20rpx;
  height: 20rpx;
  border-radius: 4rpx;
}
.legend-color.cool { background: #22d3ee; }
.legend-color.normal { background: #10b981; }
.legend-color.warm { background: #f59e0b; }
.legend-color.hot { background: #fb7185; }

.legend-hint {
  margin-left: auto;
  color: #94a3b8;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
}

.stat-card {
  padding: 24rpx;
}

.stat-label {
  display: block;
  font-size: 24rpx;
  color: #64748b;
  margin-bottom: 8rpx;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
}

.stat-value .unit {
  font-size: 22rpx;
  color: #94a3b8;
  margin-left: 4rpx;
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 4rpx;
  margin-top: 8rpx;
  font-size: 22rpx;
}

.stat-trend.up {
  color: #16a34a;
}

.stat-trend .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 28rpx;
}

/* Revenue Card */
.revenue-card {
  padding: 28rpx;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(59, 130, 246, 0.1));
}

.revenue-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24rpx;
}

.revenue-label {
  display: block;
  font-size: 24rpx;
  color: #64748b;
  margin-bottom: 8rpx;
}

.revenue-value {
  font-size: 48rpx;
  font-weight: 700;
  color: #0f172a;
}

.revenue-trend {
  display: flex;
  align-items: center;
  gap: 6rpx;
  padding: 8rpx 16rpx;
  border-radius: 100rpx;
  font-size: 24rpx;
}

.revenue-trend.up {
  background: rgba(16, 185, 129, 0.15);
  color: #16a34a;
}

.revenue-trend .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 28rpx;
}

.revenue-stats {
  display: flex;
  gap: 32rpx;
}

.rev-stat-label {
  display: block;
  font-size: 22rpx;
  color: #64748b;
}

.rev-stat-value {
  font-size: 28rpx;
  font-weight: 600;
  color: #0f172a;
}

/* Bento Grid */
.bento-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
}

.bento-item {
  padding: 24rpx;
}

.bento-label {
  display: block;
  font-size: 24rpx;
  color: #64748b;
  margin-bottom: 8rpx;
}

.bento-value {
  font-size: 40rpx;
  font-weight: 700;
  color: #0f172a;
}

.bento-value .unit {
  font-size: 24rpx;
  color: #94a3b8;
}

.bento-sub {
  display: block;
  font-size: 22rpx;
  color: #94a3b8;
  margin-top: 4rpx;
}

/* Savings Card */
.savings-card {
  padding: 28rpx;
}

.savings-list {
  margin-top: 20rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.saving-item {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.saving-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.saving-icon.yellow {
  background: rgba(245, 158, 11, 0.15);
}

.saving-icon.yellow .icon {
  color: #f59e0b;
}

.saving-icon.green {
  background: rgba(16, 185, 129, 0.15);
}

.saving-icon.green .icon {
  color: #10b981;
}

.saving-icon.blue {
  background: rgba(59, 130, 246, 0.15);
}

.saving-icon.blue .icon {
  color: #3b82f6;
}

.saving-icon .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
}

.saving-info {
  flex: 1;
}

.saving-label {
  display: block;
  font-size: 26rpx;
  color: #0f172a;
  font-weight: 500;
}

.saving-value {
  font-size: 24rpx;
  color: #64748b;
}

.saving-bar {
  width: 120rpx;
  height: 12rpx;
  background: rgba(0, 0, 0, 0.08);
  border-radius: 100rpx;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: #f59e0b;
  border-radius: 100rpx;
}

.bar-fill.green {
  background: #10b981;
}

.bar-fill.blue {
  background: #3b82f6;
}

.bar-fill.cyan {
  background: #06b6d4;
}

.saving-icon.cyan {
  background: rgba(6, 182, 212, 0.15);
}

.saving-icon.cyan .icon {
  color: #06b6d4;
}

/* 百分比文字 */
.saving-percent {
  font-size: 24rpx;
  font-weight: 600;
  color: #64748b;
  min-width: 60rpx;
  text-align: right;
}

/* 堆叠进度条 */
.stacked-bar {
  display: flex;
  width: 100%;
  height: 16rpx;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 100rpx;
  overflow: hidden;
  margin: 24rpx 0 16rpx;
}

.stack-segment {
  height: 100%;
}

.stack-segment.blue {
  background: #3b82f6;
}

.stack-segment.yellow {
  background: #f59e0b;
}

.stack-segment.green {
  background: #10b981;
}

.stack-segment.cyan {
  background: #06b6d4;
}

/* Period Toggle */
.savings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.period-toggle {
  display: flex;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 12rpx;
  padding: 4rpx;
}

.period-btn {
  padding: 8rpx 20rpx;
  font-size: 24rpx;
  color: #64748b;
  border-radius: 10rpx;
  transition: all 0.2s;
}

.period-btn.active {
  background: #fff;
  color: #0f172a;
  font-weight: 600;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

/* Savings Total */
.savings-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20rpx;
  margin-top: 20rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.total-label {
  font-size: 28rpx;
  font-weight: 600;
  color: #0f172a;
}

.total-value {
  font-size: 32rpx;
  font-weight: 700;
  color: #10b981;
}

/* Legend */
.legend {
  display: flex;
  gap: 20rpx;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 22rpx;
  color: #64748b;
}

.legend-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 4rpx;
}

.legend-dot.income {
  background: #10b981;
}

.legend-dot.expense {
  background: #ef4444;
}

/* Monthly Chart */
.chart-placeholder.monthly {
  height: 280rpx;
  padding: 0;
  overflow: visible;
  position: relative;
}

/* Profit Line SVG */
.profit-line-svg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50rpx;
  pointer-events: none;
  z-index: 5;
}

/* Profit Points */
.profit-points {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50rpx;
  z-index: 10;
}

.profit-point {
  position: absolute;
  width: 20rpx;
  height: 20rpx;
  background: #3b82f6;
  border: 4rpx solid #fff;
  border-radius: 50%;
  box-shadow: 0 4rpx 12rpx rgba(59, 130, 246, 0.4);
  transform: translate(-50%, 50%);
  cursor: pointer;
}

.profit-point.active {
  width: 28rpx;
  height: 28rpx;
  background: #2563eb;
  box-shadow: 0 0 0 8rpx rgba(59, 130, 246, 0.2);
}

/* Tooltip */
.chart-tooltip {
  position: absolute;
  top: 10rpx;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  padding: 8rpx 20rpx;
  border-radius: 100rpx;
  z-index: 20;
  white-space: nowrap;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0,0,0,0.05);
  pointer-events: none;
}

.tooltip-profit {
  display: block;
  font-size: 24rpx;
  font-weight: 700;
  color: #10b981;
}

/* Legend Line */
.legend-line {
  width: 24rpx;
  height: 4rpx;
  border-radius: 2rpx;
}

.legend-line.profit {
  background: #3b82f6;
}

.monthly-bars {
  height: 240rpx;
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  padding-bottom: 50rpx;
}

.month-group {
  display: flex;
  gap: 8rpx;
  align-items: flex-end;
  position: relative;
  height: 100%;
}

.month-group .bar {
  width: 28rpx;
  border-radius: 8rpx 8rpx 0 0;
  min-height: 20rpx;
}

.month-group .bar.income {
  background: linear-gradient(to top, #10b981, #34d399);
}

.month-group .bar.expense {
  background: linear-gradient(to top, #ef4444, #f87171);
}

.month-label {
  position: absolute;
  bottom: -36rpx;
  left: 50%;
  transform: translateX(-50%);
  font-size: 20rpx;
  color: #94a3b8;
  white-space: nowrap;
}

.bottom-spacer {
  height: 160rpx;
}

/* Icon base */
.icon {
  font-family: 'Material Symbols Outlined';
}

/* DC/AC Param Cards */
.params-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
}

.param-card {
  padding: 24rpx;
}

.param-header {
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding-bottom: 16rpx;
  margin-bottom: 16rpx;
  border-bottom: 1px solid rgba(0,0,0,0.05);
}

.param-icon {
  font-size: 32rpx;
}
.param-icon.amber { color: #f59e0b; }
.param-icon.green { color: #10b981; }

.param-title {
  font-size: 26rpx;
  font-weight: 700;
  color: #0f172a;
}

.param-list {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.param-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.param-label {
  font-size: 24rpx;
  color: #94a3b8;
}

.param-value {
  font-size: 24rpx;
  font-weight: 600;
  color: #0f172a;
}
.param-value.primary { color: #3b82f6; }
.param-value.green { color: #10b981; }

.charger-legend {
  padding-top: 24rpx;
  border-top: 1px solid rgba(0,0,0,0.05);
  margin-top: 24rpx;
}

.legend-color.idle-dot { background: #10b981; }
.legend-color.charging-dot { background: #3b82f6; }
.legend-color.fault-dot { background: #ef4444; }
.legend-color.offline-dot { background: #94a3b8; }

/* Charger Filter Scroll */
.charger-filter-scroll {
  margin-bottom: 24rpx;
  white-space: nowrap;
}

.charger-filter-row {
  display: inline-flex;
  gap: 16rpx;
  padding: 4rpx 0;
}

.charger-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 12rpx;
  padding: 16rpx 28rpx;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 100rpx;
  font-size: 28rpx;
  color: #64748b;
  white-space: nowrap;
}

.charger-filter-chip.active {
  background: #fff;
  border-color: #0f172a;
  color: #0f172a;
  font-weight: 600;
}

.filter-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
}

.filter-dot.gray { background: #9ca3af; }
.filter-dot.blue { background: #3b82f6; }
.filter-dot.green { background: #10b981; }
.filter-dot.red { background: #ef4444; }

/* Charger Grid Card */
.charger-grid-card {
  padding: 32rpx;
  background: #fff !important;
}

.charger-grid-new {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
}

.charger-cell {
  aspect-ratio: 1;
  border-radius: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  transition: all 0.2s ease;
}

.charger-cell.charging {
  background: #3b82f6;
}

.charger-cell.idle {
  background: #10b981;
}

.charger-cell.fault {
  background: #ef4444;
}

.charger-cell.offline {
  background: #9ca3af;
}

.charger-num {
  font-size: 40rpx;
  font-weight: 700;
  color: #fff;
}

.charger-percent {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
}

.charger-warn-icon {
  font-size: 28rpx;
}

/* Charger Legend */
.charger-legend-row {
  display: flex;
  justify-content: center;
  gap: 32rpx;
  margin-top: 32rpx;
  padding-top: 24rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.charger-legend-item {
  display: flex;
  align-items: center;
  gap: 10rpx;
  font-size: 24rpx;
  color: #64748b;
}

.legend-circle {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
}

.legend-circle.green { background: #10b981; }
.legend-circle.blue { background: #3b82f6; }
.legend-circle.red { background: #ef4444; }
.legend-circle.gray { background: #9ca3af; }
</style>
