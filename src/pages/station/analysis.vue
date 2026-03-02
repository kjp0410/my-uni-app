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
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'carbon' }"
          @click="activeTab = 'carbon'"
        >
          <Icon name="energy_savings_leaf" />
          <text>碳排分析</text>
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
            <!-- Battery System Overview -->
            <view class="glass-card pv-overview-card">
              <view class="card-header">
                <view class="header-title-row">
                   <text class="icon header-icon pv-icon">battery_charging_full</text>
                   <text class="card-title">储能系统概览</text>
                </view>
              </view>
              
              <view class="battery-overview-grid">
                <view class="bo-item">
                  <text class="bo-label">设计容量</text>
                  <view class="bo-value-row">
                    <text class="bo-value">200</text>
                    <text class="bo-unit">kWh</text>
                  </view>
                </view>
                <view class="bo-item">
                  <text class="bo-label">设计功率</text>
                  <view class="bo-value-row">
                    <text class="bo-value">100</text>
                    <text class="bo-unit">kW</text>
                  </view>
                </view>
                <view class="bo-item">
                  <text class="bo-label">实时功率(放电)</text>
                  <view class="bo-value-row">
                    <text class="bo-value red">-45.2</text>
                    <text class="bo-unit">kW</text>
                  </view>
                </view>
                <view class="bo-item">
                  <text class="bo-label">实时SOC</text>
                  <view class="bo-value-row">
                    <text class="bo-value green">75.4</text>
                    <text class="bo-unit">%</text>
                  </view>
                </view>
              </view>
            </view>

            <!-- Cell Consistency Card -->
            <view class="glass-card analysis-card">
              <view class="card-header">
                <view class="header-title-row">
                   <text class="icon header-icon bar-chart-icon">bar_chart</text>
                   <text class="card-title">电芯一致性监测</text>
                </view>
                <view class="header-stat online-stat">
                  <text>共 {{ batteryPacks.length }} 包</text>
                </view>
              </view>

              <!-- Pack Cards -->
              <view class="pack-cards">
                <view
                  v-for="pack in batteryPacks"
                  :key="pack.id"
                  class="pack-card"
                  :class="{'is-warn': pack.deltaClass === 'delta-warn', 'is-danger': pack.deltaClass === 'delta-danger'}"
                >
                  <view class="pack-card-header">
                     <view class="pack-title-area">
                        <text class="icon pack-icon" :class="pack.statusColor">battery_full</text>
                        <text class="pack-name">{{ pack.name }}</text>
                        <text class="pack-cells">{{ pack.cellCount }} 节</text>
                     </view>
                     <view class="pack-status-badge" :class="pack.statusBg">
                        <text :class="pack.statusColor">{{ pack.statusText }}</text>
                     </view>
                  </view>
                  
                  <view class="pack-data-grid">
                     <view class="pack-data-col">
                       <text class="pdc-label">最低电压</text>
                       <text class="pdc-value">{{ pack.minV }}<text class="pdc-unit">V</text></text>
                     </view>
                     <view class="pack-data-divider"></view>
                     <view class="pack-data-col">
                       <text class="pdc-label">最高电压</text>
                       <text class="pdc-value">{{ pack.maxV }}<text class="pdc-unit">V</text></text>
                     </view>
                     <view class="pack-data-divider"></view>
                     <view class="pack-data-col">
                       <text class="pdc-label">最大压差</text>
                       <text class="pdc-value" :class="pack.deltaClass">{{ pack.delta }}<text class="pdc-unit">V</text></text>
                     </view>
                  </view>
                </view>
              </view>

              <view class="consistency-footer">
                <text class="icon info-icon">info</text>
                <text class="consistency-status">阈值: 压差 ≤ 0.1V 正常</text>
              </view>
            </view>

            <!-- Temperature Card -->
            <view class="glass-card analysis-card">
              <view class="card-header">
                <view class="header-title-row">
                   <text class="icon header-icon temp-icon">thermostat</text>
                   <text class="card-title">电池温度监测</text>
                </view>
                <view class="header-stat">
                  <text>异常包: </text>
                  <text class="hotspot-count">{{ batteryPacks.filter(p => p.hasAlert).length }}</text>
                </view>
              </view>

              <!-- Pack Temp Cards -->
              <view class="pack-cards">
                <view
                  v-for="pack in batteryPacks"
                  :key="pack.id"
                  class="pack-card temp-card-style"
                  :class="{'is-warn': pack.tempStatusText === '偏高', 'is-danger': pack.tempStatusText === '告警'}"
                >
                  <view class="pack-card-header">
                     <view class="pack-title-area">
                        <text class="icon pack-icon" :class="pack.tempStatusColor">thermostat</text>
                        <text class="pack-name">{{ pack.name }}</text>
                     </view>
                     <view class="pack-status-badge" :class="pack.tempStatusBg">
                        <text :class="pack.tempStatusColor">{{ pack.tempStatusText }}</text>
                     </view>
                  </view>
                  
                  <view class="pack-data-grid">
                     <view class="pack-data-col">
                       <text class="pdc-label">最低</text>
                       <text class="pdc-value" :class="pack.minTempClass">{{ pack.minTemp }}<text class="pdc-unit">°C</text></text>
                     </view>
                     <view class="pack-data-divider"></view>
                     <view class="pack-data-col">
                       <text class="pdc-label">平均</text>
                       <text class="pdc-value">{{ pack.avgTemp }}<text class="pdc-unit">°C</text></text>
                     </view>
                     <view class="pack-data-divider"></view>
                     <view class="pack-data-col">
                       <text class="pdc-label">最高</text>
                       <text class="pdc-value" :class="pack.maxTempClass">{{ pack.maxTemp }}<text class="pdc-unit">°C</text></text>
                     </view>
                  </view>
                </view>
              </view>

              <!-- Temp Legend -->
              <view class="temp-legend-row">
                <view class="temp-legend-item"><view class="temp-legend-dot tld-normal"></view><text>≤35°C 正常</text></view>
                <view class="temp-legend-item"><view class="temp-legend-dot tld-warn"></view><text>35-45°C 偏高</text></view>
                <view class="temp-legend-item"><view class="temp-legend-dot tld-danger"></view><text>>45°C 告警</text></view>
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

          <!-- 支付宝风格：收益明细 -->
          <view class="alipay-finance">
            <!-- 头部蓝色区域 -->
            <view class="ali-header">
              <view class="ali-h-top">
                <view class="ali-h-left">
                  <text class="ali-h-title">{{ aliTabLabel }}收益(元)</text>
                  <text class="ali-h-amount">+{{ currentPeriodTotal }}</text>
                  <text class="ali-h-sub">昨日收益: +{{ previousPeriodTotal }}</text>
                </view>
                <view class="ali-h-right">
                  <text class="ali-h-title">IRR(内部收益率)</text>
                  <text class="ali-h-rate">+{{ irrValue.toFixed(2) }}%</text>
                  <view class="ali-h-link" @click="showIrrChart = !showIrrChart">
                    {{ showIrrChart ? '收起' : 'IRR年度走势图' }} <text class="icon ali-icon">{{ showIrrChart ? 'expand_less' : 'expand_more' }}</text>
                  </view>
                </view>
              </view>
            </view>

            <!-- 展开的走势图卡片 -->
            <view class="ali-irr-panel" v-if="showIrrChart">
               <view class="ali-irr-content">
                 <text class="ali-irr-title">走势图</text>
                 <view class="ali-irr-chart-box">
                    <view class="ali-irr-y-axis">
                       <text>{{ (irrValue * 1.2).toFixed(2) }}%</text>
                       <text>{{ (irrValue * 1.05).toFixed(2) }}%</text>
                       <text>{{ (irrValue * 0.9).toFixed(2) }}%</text>
                       <text>{{ (irrValue * 0.75).toFixed(2) }}%</text>
                    </view>
                    <view class="ali-irr-chart-area">
                       <!-- 背景网格线 -->
                       <view class="ali-irr-grid-line" style="top: 0%"></view>
                       <view class="ali-irr-grid-line" style="top: 33.3%"></view>
                       <view class="ali-irr-grid-line" style="top: 66.6%"></view>
                       <!-- SVG 折线 -->
                       <svg class="ali-irr-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                         <!-- 模拟趋势折线 -->
                         <polyline points="0,50 15,48 30,48 40,46 45,55 55,53 70,54 85,50 100,45"
                           fill="none" stroke="#3b82f6" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>
                       </svg>
                       <!-- 终点蓝色小圆点 -->
                       <view class="ali-irr-dot" style="right: 0; top: 45%; transform: translate(50%, -50%);"></view>
                    </view>
                 </view>
                 <view class="ali-irr-x-axis">
                    <text>2024年</text>
                    <text>2025年</text>
                    <text>2026年</text>
                 </view>
               </view>
            </view>

            <!-- 白色主卡片区域 -->
            <view class="ali-card">
              <!-- 顶部 Tabs -->
              <view class="ali-tabs">
                <text class="ali-tab" :class="{active: aliTab === 'day'}" @click="aliTab = 'day'">日收益</text>
                <text class="ali-tab" :class="{active: aliTab === 'week'}" @click="aliTab = 'week'">周收益</text>
                <text class="ali-tab" :class="{active: aliTab === 'month'}" @click="aliTab = 'month'">月收益</text>
                <text class="ali-tab" :class="{active: aliTab === 'year'}" @click="aliTab = 'year'">年收益</text>
              </view>

              <!-- Chart: Week / Month / Year -->
              <view class="ali-chart" v-if="aliTab !== 'day'">
                <view class="ali-bars">
                  <view class="ali-bar-col" v-for="(item, i) in aliChartData" :key="i" @click="aliSelectIndex = i">
                    <text class="ali-bar-val" :class="{active: aliSelectIndex === i}">+{{ item.value }}</text>
                    <view class="ali-bar-track">
                       <view class="ali-bar-fill" :class="{active: aliSelectIndex === i}" :style="{height: item.heightPercent + '%'}"></view>
                       <view class="ali-bar-dot" v-if="aliSelectIndex === i" :style="{bottom: item.heightPercent + '%'}"></view>
                    </view>
                    <text class="ali-bar-label" :class="{active: aliSelectIndex === i}">{{ item.label }}</text>
                  </view>
                </view>
              </view>

              <!-- Calendar view for Day -->
              <view class="ali-calendar" v-if="aliTab === 'day'">
                <view class="ali-cal-title">
                  <text class="icon ali-cal-icon">chevron_left</text>
                  <text>2026年02月</text>
                  <text class="icon ali-cal-icon light">chevron_right</text>
                </view>
                <view class="ali-cal-grid">
                   <view class="ali-cal-row head">
                     <text>日</text><text>一</text><text>二</text><text>三</text><text>四</text><text>五</text><text>六</text>
                   </view>
                   <view class="ali-cal-row days">
                     <view class="ali-cal-cell" v-for="c in calendarCells" :key="c.d" :class="{active: c.active, past: c.past}" @click="c.hasVal && (aliSelectIndex = c.d)">
                        <text class="cal-date">{{ c.date }}</text>
                        <text class="cal-val" :class="{zero: c.val==='0.00'}" v-if="c.hasVal || c.past">{{ c.val }}</text>
                     </view>
                   </view>
                </view>
              </view>

              <!-- Sub Grids -->
              <view class="ali-subgrid week-subgrid" v-if="aliTab === 'week'">
                 <view v-for="(g, i) in subGridItems" :key="i" class="ali-sub-item">
                    <text class="sub-label">{{ g.label }}</text>
                    <text class="sub-date" :class="{active: g.isToday}">{{ g.subLabel }}</text>
                    <text class="sub-val" :class="{empty: g.isEmpty}">{{ g.val }}</text>
                 </view>
              </view>

              <view class="ali-subgrid month-subgrid" v-if="aliTab === 'month'">
                 <view v-for="(g, i) in subGridItems" :key="i" class="ali-sub-item" style="flex: 0 0 33%">
                   <text class="sub-label">{{ g.label }}</text>
                   <text class="sub-val" :class="{empty: g.isEmpty}">{{ g.val }}</text>
                 </view>
              </view>

              <view class="ali-divider"></view>

              <!-- Composition -->
              <view class="ali-comp">
                 <view class="ali-comp-top">
                   <text class="ali-comp-title">收益构成</text>
                   <text class="ali-comp-date">{{ compDateLabel }}</text>
                 </view>
                 <view class="ali-comp-list">
                   <view class="ac-row head">
                     <text class="ac-type">类型</text>
                     <text class="ac-val">{{ aliTabLabel }}收益</text>
                   </view>
                   <view class="ac-row" v-for="item in currentCompositionList" :key="item.name">
                     <text class="ac-type">{{ item.name }}</text>
                     <view class="ac-bar-box">
                       <view class="ac-bar-fill" :style="{width: item.percent + '%'}"></view>
                     </view>
                     <text class="ac-val">+{{ item.value }}</text>
                   </view>
                 </view>
              </view>
            </view>
          </view>
        </view>

        <!-- Carbon Emission Analysis Tab -->
        <view v-if="activeTab === 'carbon'" class="tab-content">
           <!-- 卡片一：全局合规与碳效评价 -->
           <view class="glass-card carbon-card">
              <view class="carbon-card-header">
                 <text class="carbon-card-title">全局合规与碳效评价</text>
                 <view class="carbon-badges">
                    <view class="c-badge bg-green">
                       <text class="icon c-badge-icon">stars</text>
                       <text>A级 (五星)</text>
                    </view>
                    <view class="c-badge bg-light-green">
                       <text class="c-badge-val">↓ 15.2%</text>
                    </view>
                 </view>
              </view>
              
              <view class="c-metric-row">
                 <view class="c-main-metric">
                    <text class="c-metric-label">单位能耗碳排放</text>
                    <view class="c-metric-val-row">
                       <text class="c-metric-val" :style="{ color: carbonIntensityColor }">{{ carbonIntensity.toFixed(2) }}</text>
                       <text class="c-metric-unit">tCO₂e/tce</text>
                    </view>
                 </view>
                 <view class="c-sub-metric">
                    <text class="c-metric-label">当年综合能源消费量</text>
                    <view class="c-metric-val-row">
                       <text class="c-metric-val-small">{{ energyConsumption.toFixed(2) }}</text>
                       <text class="c-metric-unit">万吨标准煤</text>
                    </view>
                 </view>
              </view>

              <!-- 阈值刻度线 -->
              <view class="c-threshold-bar-container">
                 <view class="c-threshold-track">
                    <view class="c-threshold-fill" :style="{ width: intensityPercent + '%', background: isCarbonWarn ? '#ef4444' : '#10b981' }"></view>
                    <view class="c-threshold-marker" :style="{ left: thresholdPercent + '%' }">
                       <view class="c-marker-line"></view>
                       <text class="c-marker-label">≤0.4 阈值红线</text>
                    </view>
                 </view>
              </view>
           </view>
           
           <!-- 卡片二：能源结构动态分析 -->
           <view class="glass-card carbon-card">
              <view class="carbon-card-header">
                 <view class="carbon-title-wrap">
                    <text class="carbon-card-title">能源结构动态分析</text>
                    <text class="c-card-subtitle">非化石能源占比 {{ nonFossilTotalPercent }}%</text>
                 </view>
                 <view class="c-filter-container">
                    <view class="c-filter-select" @click="showYearDropdown = !showYearDropdown">
                       <text>{{ carbonYear }}年</text>
                       <text class="icon">expand_more</text>
                    </view>
                    <view class="c-dropdown-list" v-if="showYearDropdown">
                       <view 
                          class="c-dropdown-item" 
                          v-for="year in carbonYears" 
                          :key="year"
                          :class="{ active: year === carbonYear }"
                          @click="selectCarbonYear(year)"
                       >
                          {{ year }}年
                       </view>
                    </view>
                 </view>
              </view>
              
              <view class="c-donut-container">
                 <view class="c-donut-chart" :style="{ background: `conic-gradient(#3b82f6 0% ${donutSegments.p1}%, #0ea5e9 ${donutSegments.p1}% ${donutSegments.p2}%, #10b981 ${donutSegments.p2}% ${donutSegments.p3}%, #f59e0b ${donutSegments.p3}% 100%)` }">
                    <view class="c-donut-inner">
                       <text class="c-donut-inner-label">非化石能源</text>
                       <text class="c-donut-inner-val">结构比</text>
                    </view>
                 </view>
                 
                 <view class="c-donut-legend">
                    <view class="c-legend-item">
                       <view class="c-legend-dot" style="background: #3b82f6"></view>
                       <view class="c-legend-text">
                          <text class="c-legend-name">光伏直供</text>
                          <text class="c-legend-pct">{{ energyStructureData.pv }}%</text>
                       </view>
                    </view>
                    <view class="c-legend-item">
                       <view class="c-legend-dot" style="background: #0ea5e9"></view>
                       <view class="c-legend-text">
                          <text class="c-legend-name">风电</text>
                          <text class="c-legend-pct">{{ energyStructureData.wind }}%</text>
                       </view>
                    </view>
                    <view class="c-legend-item">
                       <view class="c-legend-dot" style="background: #10b981"></view>
                       <view class="c-legend-text">
                          <text class="c-legend-name">绿电交易</text>
                          <text class="c-legend-pct">{{ energyStructureData.green }}%</text>
                       </view>
                    </view>
                    <view class="c-legend-item">
                       <view class="c-legend-dot" style="background: #f59e0b"></view>
                       <view class="c-legend-text">
                          <text class="c-legend-name">储能放电</text>
                          <text class="c-legend-pct">{{ energyStructureData.ess }}%</text>
                       </view>
                    </view>
                 </view>
              </view>
           </view>

           <!-- 卡片三：绿色基建覆盖概览 -->
           <view class="carbon-grid-2">
              <view class="glass-card c-half-card">
                 <text class="c-half-title">停车场新能源<br/>补能设施配置率</text>
                 <view class="c-circle-progress">
                    <view class="c-circle-track" :style="{ background: `conic-gradient(#10b981 ${chargerCoverage}%, #e2e8f0 ${chargerCoverage}%)` }">
                       <view class="c-circle-inner">
                          <text class="c-circle-val">{{ chargerCoverage }}%</text>
                       </view>
                    </view>
                 </view>
              </view>
              <view class="glass-card c-half-card">
                 <text class="c-half-title">屋面光伏<br/>覆盖率</text>
                 <view class="c-circle-progress">
                    <view class="c-circle-track" :style="{ background: `conic-gradient(#3b82f6 ${pvCoverage}%, #e2e8f0 ${pvCoverage}%)` }">
                       <view class="c-circle-inner">
                          <text class="c-circle-val">{{ pvCoverage }}%</text>
                       </view>
                    </view>
                 </view>
              </view>
           </view>

           <!-- 卡片四：耗能与碳排趋势对比 -->
           <view class="glass-card carbon-card">
              <view class="carbon-card-header">
                 <text class="carbon-card-title">耗能与碳排趋势</text>
                 <view class="c-segment-control">
                    <text class="c-seg-btn" :class="{active: carbonTrendPeriod === 'year'}" @click="carbonTrendPeriod = 'year'">按年</text>
                    <text class="c-seg-btn" :class="{active: carbonTrendPeriod === 'month'}" @click="carbonTrendPeriod = 'month'">按月</text>
                 </view>
              </view>
              
              <view class="c-dual-chart">
                 <view class="c-chart-legend">
                    <view class="c-cl-item"><view class="c-cl-box bg-blue"></view><text>能源消费量(tce)</text></view>
                    <view class="c-cl-item"><view class="c-cl-box bg-dark"></view><text>CO₂排放量(t)</text></view>
                 </view>
                 
                 <view class="c-chart-bars-area">
                    <view class="c-chart-group" v-for="(lbl, idx) in trendData.labels" :key="idx">
                       <view class="c-bars-wrapper">
                          <view class="c-bar bar-energy" :style="{ height: (trendData.energy[idx] / trendData.maxEnergy * 100) + '%' }"></view>
                          <view class="c-bar bar-carbon" :style="{ height: (trendData.carbon[idx] / trendData.maxCarbon * 100) + '%' }"></view>
                       </view>
                       <text class="c-x-label">{{ lbl }}</text>
                    </view>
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

const activeTab = ref<'device' | 'financial' | 'carbon'>('device');
const activeDevice = ref('pv');

// Dynamic device types from hook
const deviceTypes = computed(() => availableTabs.value);

// Auto-select first available device
watch(deviceTypes, (list) => {
    if (list.length > 0 && !list.find(d => d.key === activeDevice.value)) {
        activeDevice.value = list[0].key;
    }
}, { immediate: true });

// --- 碳排分析数据逻辑 ---
const carbonYears = ['2022', '2023', '2024', '2025', '2026'];
const carbonYear = ref('2026');
const carbonTrendPeriod = ref<'year' | 'month'>('year');
const showYearDropdown = ref(false);

const selectCarbonYear = (year: string) => {
   carbonYear.value = year;
   showYearDropdown.value = false;
};

const carbonYearIndex = computed(() => carbonYears.indexOf(carbonYear.value));
const onCarbonYearChange = (e: any) => {
   carbonYear.value = carbonYears[e.detail.value];
};

const nonFossilTotalPercent = computed(() => {
   if (carbonYear.value === '2022') return '60';
   if (carbonYear.value === '2023') return '68';
   if (carbonYear.value === '2024') return '75';
   if (carbonYear.value === '2025') return '80';
   return '85';
});

// Card 1
const carbonIntensity = ref(0.35);
const carbonThreshold = 0.40;
const energyConsumption = ref(1.2);

const isCarbonWarn = computed(() => carbonIntensity.value >= carbonThreshold * 0.9);
const carbonIntensityColor = computed(() => isCarbonWarn.value ? '#ef4444' : '#0f172a');
const intensityPercent = computed(() => Math.min(100, (carbonIntensity.value / (carbonThreshold * 1.5)) * 100));
const thresholdPercent = computed(() => ((carbonThreshold / (carbonThreshold * 1.5)) * 100));

// Card 2
const energyStructureData = computed(() => {
   if (carbonYear.value === '2022') return { pv: 15, wind: 10, green: 5, ess: 70 };
   if (carbonYear.value === '2023') return { pv: 25, wind: 12, green: 8, ess: 55 };
   if (carbonYear.value === '2024') return { pv: 25, wind: 15, green: 10, ess: 50 };
   if (carbonYear.value === '2025') return { pv: 30, wind: 20, green: 15, ess: 35 };
   return { pv: 45, wind: 25, green: 20, ess: 10 };
});

const donutSegments = computed(() => {
   const data = energyStructureData.value;
   let acc = 0;
   const p1 = (acc += data.pv);
   const p2 = (acc += data.wind);
   const p3 = (acc += data.green);
   const p4 = (acc += data.ess);
   return { p1, p2, p3, p4 };
});

// Card 3
const chargerCoverage = ref(35);
const pvCoverage = ref(65);

// Card 4
const trendData = computed(() => {
   if (carbonTrendPeriod.value === 'year') {
      return {
         labels: ['2022', '2023', '2024', '2025', '2026'],
         energy: [80, 95, 110, 105, 120],
         carbon: [31, 37, 42, 40, 42],
         maxEnergy: 150,
         maxCarbon: 150
      };
   }
   return {
      labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      energy: [10, 12, 15, 14, 18, 20, 25, 24, 19, 16, 13, 11],
      carbon: [3.8, 4.5, 5.8, 5.2, 7.0, 7.5, 9.5, 9.0, 7.2, 6.0, 4.8, 4.0],
      maxEnergy: 30,
      maxCarbon: 30
   };
});

// ====== 电池包虚拟数据 ======
const batteryPacks = ref([
  {
    id: 'pack1', name: '电池包 #1', cellCount: 16,
    // 电芯一致性
    minV: '3.21', maxV: '3.26', delta: '0.05',
    deltaClass: 'delta-ok', statusText: '正常', statusBg: 'sbg-ok', statusColor: 'sc-ok',
    // 温度
    minTemp: '24.5', avgTemp: '29.8', maxTemp: '33.2',
    minTempClass: 'tc-cool', maxTempClass: '',
    hasAlert: false, tempStatusText: '正常', tempStatusBg: 'sbg-ok', tempStatusColor: 'sc-ok',
  },
  {
    id: 'pack2', name: '电池包 #2', cellCount: 16,
    minV: '3.18', maxV: '3.27', delta: '0.09',
    deltaClass: 'delta-warn', statusText: '偏大', statusBg: 'sbg-warn', statusColor: 'sc-warn',
    minTemp: '26.1', avgTemp: '34.2', maxTemp: '42.8',
    minTempClass: '', maxTempClass: 'tc-warn',
    hasAlert: true, tempStatusText: '偏高', tempStatusBg: 'sbg-warn', tempStatusColor: 'sc-warn',
  },
  {
    id: 'pack3', name: '电池包 #3', cellCount: 16,
    minV: '3.19', maxV: '3.30', delta: '0.11',
    deltaClass: 'delta-danger', statusText: '异常', statusBg: 'sbg-danger', statusColor: 'sc-danger',
    minTemp: '25.3', avgTemp: '35.6', maxTemp: '48.5',
    minTempClass: '', maxTempClass: 'tc-danger',
    hasAlert: true, tempStatusText: '告警', tempStatusBg: 'sbg-danger', tempStatusColor: 'sc-danger',
  },
]);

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

// --- 支付宝风格财务图表逻辑 --- */
const stationFinancialData = computed(() => getStationFinancialData(stationId.value));
const aliTab = ref<'day' | 'week' | 'month' | 'year'>('month');
const aliSelectIndex = ref(4);

const showIrrChart = ref(false);
const irrValue = computed(() => {
  const roi = stationFinancialData.value?.keyMetrics?.roi || 8.52;
  // 确保 IRR 大于 6%
  return roi < 6 ? roi + 6 : roi;
});

watch(aliTab, () => {
   aliSelectIndex.value = 4;
});

const aliTabLabel = computed(() => {
  const map: Record<string, string> = { day: '日', week: '周', month: '月', year: '年' };
  return map[aliTab.value];
});

const aliChartData = computed(() => {
   let data = [];
   const baseInc = config.value.hasPV ? 5000 : 2000;
   
   if (aliTab.value === 'year') {
      const startYear = 2022;
      for (let i = 0; i < 5; i++) {
         const val = baseInc * 12 + (i * 5000) + Math.random() * 2000;
         data.push({ label: i === 4 ? '本年' : `${startYear + i}年`, value: val.toFixed(2), rawValue: val, heightPercent: 0 });
      }
   } else if (aliTab.value === 'month') {
      for (let i = 0; i < 5; i++) {
         const val = baseInc + (i * 500) + Math.random() * 400;
         let m = 10 + i;
         let label = i === 4 ? '本月' : `25年${m}月`;
         if (m > 12) label = `26年${m - 12}月`;
         data.push({ label, value: val.toFixed(2), rawValue: val, heightPercent: 0 });
      }
   } else if (aliTab.value === 'week') {
      for (let i = 0; i < 5; i++) {
         const val = (baseInc / 4) + (i * 100) + Math.random() * 200;
         let label = i === 4 ? '本周' : `02.${1 + i * 7 > 28 ? (1+i*7-28) : (1+i*7)}-02.${7 + i * 7 > 28 ? (7+i*7-28) : (7+i*7)}`; 
         data.push({ label, value: val.toFixed(2), rawValue: val, heightPercent: 0 });
      }
   } else {
      return [];
   }
   
   const max = Math.max(...data.map(d => d.rawValue));
   data.forEach(d => d.heightPercent = (d.rawValue / max) * 100);
   return data;
});

const currentPeriodTotal = computed(() => {
   if (aliTab.value === 'day') return '93.15';
   if (!aliChartData.value[aliSelectIndex.value]) return '0.00';
   return aliChartData.value[aliSelectIndex.value].value;
});

const previousPeriodTotal = computed(() => {
   return '90.48';
});

const compDateLabel = computed(() => {
  if (aliTab.value === 'day') return '2026年2月25日';
  if (aliTab.value === 'week') return '2月23日-3月1日';
  if (aliTab.value === 'month') return '2026年2月';
  return '2026年全年';
});

// Calculate composition list based on selection
const currentCompositionList = computed(() => {
  const rev = stationFinancialData.value?.revenueBreakdown?.monthly || { pvSelfUseSavings: 0, peakValleyArbitrage: 0, chargingServiceFee: 0, pvGridExport: 0 };
  let multiplier = 1;
  if (aliTab.value === 'day') multiplier = 0.03;
  else if (aliTab.value === 'week') multiplier = 0.25;
  else if (aliTab.value === 'year') multiplier = 12;

  const historyScale = (aliSelectIndex.value + 1) / 5; // earlier periods have less revenue

  const pvVal = (rev.pvSelfUseSavings * multiplier * historyScale) || 0;
  const peakVal = (rev.peakValleyArbitrage * multiplier * historyScale) || 0;
  const evVal = (rev.chargingServiceFee * multiplier * historyScale) || 0;
  const gridVal = (rev.pvGridExport * multiplier * historyScale) || 0;

  const total = pvVal + peakVal + evVal + gridVal || 1;
  const list = [];
  
  if (config.value?.hasPV) {
     list.push({ name: '合同能源管理电费收益', value: pvVal.toFixed(2), percent: (pvVal / total) * 100 });
     list.push({ name: '光伏余电上网收入', value: gridVal.toFixed(2), percent: (gridVal / total) * 100 });
  }
  if (config.value?.hasESS && peakVal > 0) {
     list.push({ name: '峰谷电价套利收入', value: peakVal.toFixed(2), percent: (peakVal / total) * 100 });
  }
  if (config.value?.hasEVSE && evVal > 0) {
     list.push({ name: '充电桩服务费收入', value: evVal.toFixed(2), percent: (evVal / total) * 100 });
  }
  
  return list.sort((a,b) => parseFloat(b.value) - parseFloat(a.value));
});

// Calendar mock for day
const calendarCells = computed(() => {
   return Array.from({length: 28}, (_, i) => {
      const d = i + 1;
      let date = '';
      let val = '0.00';
      let active = false;
      let past = false;
      let hasVal = false;
      let isToday = false;

      if (d > 2) {
         const dayNum = d - 2;
         date = dayNum.toString();
         if (dayNum === 25) {
            date = '今';
            val = '+93.15';
            active = true;
            hasVal = true;
            isToday = true;
         } else if (dayNum === 24) {
            val = '+90.48';
            hasVal = true;
            past = true;
         } else if (dayNum > 0 && dayNum < 15) {
            val = '+' + (10 + Math.random() * 15).toFixed(2);
            hasVal = true;
            past = true;
         } else if (dayNum < 25) {
            past = true;
            hasVal = true;
         }
      }
      return { d, date, val, active, past, hasVal, isToday };
   });
});

const subGridItems = computed(() => {
   if (aliTab.value === 'week') {
      const days = ['一','二','三','四','五','六','日'];
      return days.map((label, i) => {
         let val = '';
         let isEmpty = i > 4;
         if (i === 0) val = '0.00';
         else if (i === 1) val = '+90.48';
         else if (i === 2) val = '+2.67';
         return { label, subLabel: (23 + i).toString(), val, isEmpty, isToday: i===2 };
      });
   } else if (aliTab.value === 'month') {
      return [
         { label: '01.26-02.01', val: '0.00', isEmpty: true, subLabel: '', isToday: false },
         { label: '02.02-02.08', val: '+66.92', isEmpty: false, subLabel: '', isToday: false },
         { label: '02.09-02.15', val: '+71.44', isEmpty: false, subLabel: '', isToday: false },
         { label: '02.16-02.22', val: '0.00', isEmpty: true, subLabel: '', isToday: false },
         { label: '本周', val: '+93.15', isEmpty: false, subLabel: '', isToday: false },
      ]
   }
   return [];
});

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

.result-green { color: #10b981; }

.status-divider {
  width: 1px;
  height: 40rpx;
  background: #cbd5e1;
}

.signal-icon { color: #10b981; font-size: 32rpx; }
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
  color: #10b981;
}

.pv-unit {
  font-size: 24rpx;
  color: #94a3b8;
  font-weight: 500;
}

/* Battery Overview Grid (2x2) */
.battery-overview-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.bo-item {
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  padding: 16rpx 24rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 6rpx rgba(0,0,0,0.02);
}

.bo-label {
  font-size: 22rpx;
  color: #64748b;
  margin-bottom: 8rpx;
}

.bo-value-row {
  display: flex;
  align-items: baseline;
  gap: 8rpx;
}

.bo-value {
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
}

.bo-value.green { color: #10b981; }
.bo-value.red { color: #ef4444; }

.bo-unit {
  font-size: 20rpx;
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
  color: #10b981;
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
  color: #10b981;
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
  width: 100%;
  height: calc(100% - 40rpx);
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
  background: #3b82f6;
  border: 3rpx solid #fff;
  border-radius: 50%;
  box-shadow: 0 2rpx 8rpx rgba(59, 130, 246, 0.4);
  transform: translate(-50%, 50%);
  cursor: pointer;
}

.profit-point.active {
  width: 24rpx;
  height: 24rpx;
  box-shadow: 0 0 0 6rpx rgba(59, 130, 246, 0.2);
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

.header-icon.bar-chart-icon { color: #3b82f6; }
.header-icon.temp-icon { color: #f97316; }

/* Battery Pack Cards Redesign */
.pack-cards {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
  margin-top: 16rpx;
}

.pack-card {
  background: #f8fafc;
  border-radius: 16rpx;
  padding: 16rpx 20rpx;
  border: 1px solid rgba(0,0,0,0.03);
}

.pack-card.is-warn {
  background: rgba(245, 158, 11, 0.05);
  border: 1px solid rgba(245, 158, 11, 0.15);
}

.pack-card.is-danger {
  background: rgba(239, 68, 68, 0.05);
  border: 1px solid rgba(239, 68, 68, 0.15);
}

.pack-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.pack-title-area {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.pack-icon {
  font-size: 28rpx;
}

.pack-name {
  font-size: 26rpx;
  font-weight: 600;
  color: #0f172a;
}

.pack-cells {
  font-size: 20rpx;
  color: #64748b;
  background: #e2e8f0;
  padding: 2rpx 10rpx;
  border-radius: 100rpx;
  margin-left: 6rpx;
}

.pack-card.is-warn .pack-cells {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
}

.pack-card.is-danger .pack-cells {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}

.pack-data-grid {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  border-radius: 12rpx;
  padding: 12rpx 0;
  box-shadow: 0 2rpx 6rpx rgba(0,0,0,0.02);
}

.pack-card.is-warn .pack-data-grid,
.pack-card.is-danger .pack-data-grid {
  background: rgba(255, 255, 255, 0.8);
}

.pack-data-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rpx;
}

.pdc-label {
  font-size: 20rpx;
  color: #64748b;
}

.pdc-value {
  font-size: 28rpx;
  font-weight: 700;
  color: #0f172a;
  display: flex;
  align-items: baseline;
  gap: 4rpx;
}

.pdc-unit {
  font-size: 18rpx;
  color: #94a3b8;
  font-weight: 500;
}

.pack-data-divider {
  width: 1px;
  height: 32rpx;
  background: #e2e8f0;
}

/* Consistency Footer */
.consistency-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6rpx;
  margin-top: 12rpx;
  padding-top: 12rpx;
}

.consistency-status {
  font-size: 20rpx;
  color: #94a3b8;
}

.info-icon {
  font-size: 22rpx;
  color: #cbd5e1;
}

/* Delta value colors */
.delta-ok { color: #10b981; }
.delta-warn { color: #f59e0b; }
.delta-danger { color: #ef4444; }

/* Temp value colors */
.tc-cool { color: #3b82f6; }
.tc-warn { color: #f59e0b; }
.tc-danger { color: #ef4444; }

/* Status badge */
.pack-status-badge {
  padding: 4rpx 12rpx;
  border-radius: 100rpx;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sbg-ok { background: rgba(16,185,129,0.12); }
.sbg-warn { background: rgba(245,158,11,0.12); }
.sbg-danger { background: rgba(239,68,68,0.12); }

.sc-ok { color: #10b981; font-size: 20rpx; font-weight: 700; }
.sc-warn { color: #f59e0b; font-size: 20rpx; font-weight: 700; }
.sc-danger { color: #ef4444; font-size: 20rpx; font-weight: 700; }

/* Temperature Legend */
.temp-legend-row {
  display: flex;
  justify-content: center;
  gap: 32rpx;
  margin-top: 20rpx;
  padding-top: 16rpx;
  border-top: 1px solid rgba(0,0,0,0.04);
  font-size: 22rpx;
  color: #64748b;
}

.temp-legend-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.temp-legend-dot {
  width: 14rpx;
  height: 14rpx;
  border-radius: 50%;
}

.tld-normal { background: #10b981; }
.tld-warn { background: #f59e0b; }
.tld-danger { background: #ef4444; }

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
.stat-value.cyan { color: #3b82f6; }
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
  color: #10b981;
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
  color: #10b981;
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
  background: #3b82f6;
}

.saving-icon.cyan {
  background: rgba(59, 130, 246, 0.15);
}

.saving-icon.cyan .icon {
  color: #3b82f6;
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
  background: #3b82f6;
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

/* === 建筑供电 / 项目 (orange) === */
.saving-icon.orange {
  background: rgba(249, 115, 22, 0.1);
  color: #f97316;
}

/* === 智能电表对比卡片 === */
.meter-compare-card {
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.meter-compare-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.meter-compare-title-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.meter-icon {
  font-family: 'Material Symbols Outlined';
  color: #f97316;
  font-size: 36rpx;
}

/* 两列电表卡 */
.meter-cards-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 28rpx;
}

.meter-side-card {
  flex: 1;
  border-radius: 24rpx;
  padding: 28rpx 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.meter-side-card.grid-meter {
  background: #F0FDF4;
}

.meter-side-card.internal-meter {
  background: #FFF7ED;
}

.meter-side-header {
  display: flex;
  align-items: center;
  gap: 8rpx;
  margin-bottom: 16rpx;
}

.meter-side-header .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 30rpx;
  color: #64748b;
}

.meter-side-label {
  font-size: 22rpx;
  color: #64748b;
  font-weight: 600;
}

.meter-kwh {
  font-size: 42rpx;
  font-weight: 800;
  color: #0F172A;
  line-height: 1;
}

.meter-unit {
  font-size: 20rpx;
  color: #94a3b8;
  margin-top: 4rpx;
}

.meter-sub {
  font-size: 20rpx;
  color: #94a3b8;
  margin-top: 6rpx;
}

.meter-vs {
  flex-shrink: 0;
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: #F1F5F9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  font-weight: 700;
  color: #64748B;
}

/* 差值计算 */
.meter-diff-row {
  display: flex;
  align-items: stretch;
  background: #F8FAFC;
  border-radius: 20rpx;
  padding: 24rpx 0;
  gap: 0;
}

.meter-diff-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 12rpx;
}

.meter-diff-item.highlight {
  background: rgba(249, 115, 22, 0.06);
  border-radius: 16rpx;
}

.diff-label {
  font-size: 22rpx;
  color: #94a3b8;
  margin-bottom: 6rpx;
}

.diff-value {
  font-size: 32rpx;
  font-weight: 800;
  color: #0F172A;
}

.diff-value.orange {
  color: #f97316;
}

.diff-unit {
  font-size: 16rpx;
  font-weight: 500;
  color: #94a3b8;
  margin-left: 2rpx;
}

.diff-formula {
  font-size: 18rpx;
  color: #cbd5e1;
  margin-top: 4rpx;
}

.meter-diff-divider {
  width: 2rpx;
  background: #E2E8F0;
  margin: 8rpx 0;
}

/* =========================================
   支付宝风格财务图表 CSS 改造 
   ========================================= */
.alipay-finance {
  margin-top: 32rpx;
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  border-radius: 32rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(59, 130, 246, 0.2);
}

.ali-header {
  padding: 40rpx 32rpx 50rpx 32rpx;
  color: #fff;
}

.ali-h-top {
  display: flex;
  justify-content: space-between;
}

.ali-h-left, .ali-h-right {
  display: flex;
  flex-direction: column;
}

.ali-h-right {
  align-items: flex-end;
}

.ali-h-title {
  font-size: 24rpx;
  color: rgba(255,255,255,0.8);
  margin-bottom: 12rpx;
}

.ali-h-amount {
  font-size: 56rpx;
  font-weight: 700;
  margin-bottom: 8rpx;
}

.ali-h-sub {
  font-size: 24rpx;
  color: rgba(255,255,255,0.7);
}

.ali-h-rate {
  font-size: 40rpx;
  font-weight: 700;
  margin-bottom: 24rpx;
}

.ali-h-link {
  font-size: 22rpx;
  color: rgba(255,255,255,0.6);
  display: flex;
  align-items: center;
}

.ali-icon {
  font-size: 24rpx;
  margin-left: 4rpx;
}

.ali-card {
  background: #fff;
  border-radius: 32rpx 32rpx 0 0;
  padding: 40rpx 32rpx;
}

.ali-tabs {
  display: flex;
  justify-content: space-between;
  margin-bottom: 50rpx;
  padding: 0 16rpx;
}

.ali-tab {
  font-size: 28rpx;
  color: #64748b;
  padding-bottom: 16rpx;
  position: relative;
  transition: all 0.2s;
}

.ali-tab.active {
  color: #3b82f6;
  font-weight: 600;
}

.ali-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 48rpx;
  height: 6rpx;
  background: #3b82f6;
  border-radius: 6rpx;
}

.ali-chart {
  height: 320rpx;
  display: flex;
  align-items: flex-end;
  margin-bottom: 40rpx;
}

.ali-bars {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: flex-end;
  height: 100%;
}

.ali-bar-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  height: 100%;
  justify-content: flex-end;
  border-radius: 12rpx;
}

.ali-bar-val {
  font-size: 22rpx;
  color: #ef4444;
  margin-bottom: 12rpx;
  font-weight: 700;
  opacity: 0;
  transition: opacity 0.2s;
}

.ali-bar-val.active {
  opacity: 1;
}

.ali-bar-track {
  width: 56rpx;
  height: 200rpx;
  position: relative;
  display: flex;
  align-items: flex-end;
  margin-bottom: 20rpx;
}

.ali-bar-fill {
  width: 100%;
  background: linear-gradient(180deg, rgba(239,68,68,0.6) 0%, rgba(254,202,202,0.6) 100%);
  border-radius: 8rpx 8rpx 0 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.ali-bar-fill.active {
  background: linear-gradient(180deg, rgba(239,68,68,1) 0%, rgba(239,68,68,0.8) 100%);
}

.ali-bar-dot {
  position: absolute;
  left: 50%;
  transform: translate(-50%, 50%);
  width: 12rpx;
  height: 12rpx;
  background: #fff;
  border: 4rpx solid #ef4444;
  border-radius: 50%;
  z-index: 2;
}

.ali-bar-label {
  font-size: 20rpx;
  color: #94a3b8;
  font-weight: 500;
}

.ali-bar-label.active {
  color: #475569;
  font-weight: 600;
}

/* Sub Grids */
.ali-subgrid {
  background: #f8fafc;
  border-radius: 24rpx;
  padding: 32rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 32rpx 0;
  margin-bottom: 48rpx;
}

.week-subgrid {
  justify-content: space-between;
}

.ali-sub-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.sub-label {
  font-size: 22rpx;
  color: #64748b;
  margin-bottom: 12rpx;
}

.sub-date {
  font-size: 26rpx;
  color: #0f172a;
  font-weight: 500;
  margin-bottom: 12rpx;
}

.sub-date.active {
  color: #ef4444;
  font-weight: 700;
}

.sub-val {
  font-size: 22rpx;
  color: #ef4444;
  font-weight: 600;
}

.sub-val.empty {
  color: #cbd5e1;
  font-weight: 400;
}

/* Calendar */
.ali-calendar {
  margin-bottom: 40rpx;
}

.ali-cal-title {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24rpx;
  font-size: 32rpx;
  font-weight: 500;
  color: #475569;
  margin-bottom: 32rpx;
}
.ali-cal-icon { font-size: 36rpx; color: #94a3b8; }
.ali-cal-icon.light { color: #cbd5e1; }

.ali-cal-grid {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.ali-cal-row {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
}

.ali-cal-row.head {
  font-size: 22rpx;
  color: #94a3b8;
  margin-bottom: 24rpx;
}

.ali-cal-row.days {
  gap: 16rpx 4rpx;
}

.ali-cal-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 0;
  border-radius: 16rpx;
  transition: all 0.2s;
}

.ali-cal-cell.past {
  background: #f8fafc;
}

.ali-cal-cell.active {
  background: #ef4444;
  box-shadow: 0 4rpx 12rpx rgba(239, 68, 68, 0.3);
}

.ali-cal-cell.active .cal-date, .ali-cal-cell.active .cal-val {
  color: #fff;
}

.cal-date {
  font-size: 30rpx;
  color: #0f172a;
  margin-bottom: 6rpx;
  font-weight: 500;
}

.cal-val {
  font-size: 20rpx;
  color: #ef4444;
}
.cal-val.zero { color: #cbd5e1; }

.ali-divider {
  height: 1px;
  background: #f1f5f9;
  margin-bottom: 48rpx;
}

/* Composition */
.ali-comp-top {
  display: flex;
  align-items: flex-end;
  gap: 16rpx;
  margin-bottom: 40rpx;
}

.ali-comp-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #0f172a;
}

.ali-comp-date {
  font-size: 24rpx;
  color: #94a3b8;
  margin-bottom: 4rpx;
}

.ali-comp-list {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.ac-row {
  display: flex;
  align-items: center;
}

.ac-row.head {
  margin-bottom: 12rpx;
}

.ac-row.head .ac-type, .ac-row.head .ac-val {
  font-size: 24rpx;
  color: #94a3b8;
  font-weight: 400;
}

.ac-type {
  width: 160rpx;
  font-size: 24rpx;
  color: #475569;
  font-weight: 500;
}

.ac-bar-box {
  flex: 1;
  height: 10rpx;
  background: #f1f5f9;
  border-radius: 5rpx;
  margin: 0 32rpx;
  overflow: hidden;
}

.ac-bar-fill {
  height: 100%;
  background: #ef4444;
  border-radius: 5rpx;
  transition: width 0.4s ease;
}

.ac-val {
  width: 200rpx;
  text-align: right;
  font-size: 26rpx;
  color: #ef4444;
  font-weight: 600;
}

/* IRR 走势图面板 */
.ali-irr-panel {
  margin: 0 16rpx 24rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 8rpx 32rpx rgba(15,23,42,0.05);
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-20rpx); }
  to { opacity: 1; transform: translateY(0); }
}

.ali-irr-content {
  display: flex;
  flex-direction: column;
}

.ali-irr-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 32rpx;
}

.ali-irr-chart-box {
  display: flex;
  height: 200rpx;
  margin-bottom: 12rpx;
}

.ali-irr-y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 90rpx;
  font-size: 20rpx;
  color: #94a3b8;
  padding-bottom: 20rpx;
}

.ali-irr-chart-area {
  flex: 1;
  position: relative;
  height: 100%;
}

.ali-irr-grid-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  border-top: 1px dashed #e2e8f0;
}

.ali-irr-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.ali-irr-dot {
  position: absolute;
  width: 12rpx;
  height: 12rpx;
  background: #fff;
  border: 4rpx solid #3b82f6;
  border-radius: 50%;
  box-shadow: 0 0 0 4rpx rgba(59,130,246,0.2);
}

.ali-irr-x-axis {
  display: flex;
  justify-content: space-between;
  padding-left: 90rpx;
  font-size: 20rpx;
  color: #94a3b8;
}

/* =========================================
   碳排分析 CSS 
   ========================================= */
.carbon-card {
  padding: 32rpx;
  margin-bottom: 24rpx;
}
.carbon-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32rpx;
}
.carbon-card-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
}
.carbon-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}
.c-card-subtitle {
  font-size: 24rpx;
  color: #64748b;
  font-weight: 500;
}
.carbon-badges {
  display: flex;
  gap: 12rpx;
  align-items: center;
}
.c-badge {
  display: flex;
  align-items: center;
  gap: 6rpx;
  padding: 6rpx 16rpx;
  border-radius: 100rpx;
  font-size: 20rpx;
  font-weight: 600;
}
.c-badge.bg-green {
  background: #10b981;
  color: #fff;
}
.c-badge.bg-light-green {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}
.c-badge-icon {
  font-size: 24rpx;
}
.c-metric-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 40rpx;
}
.c-main-metric {
  flex: 1;
}
.c-sub-metric {
  text-align: right;
}
.c-metric-label {
  font-size: 24rpx;
  color: #64748b;
  margin-bottom: 8rpx;
  display: block;
}
.c-metric-val-row {
  display: flex;
  align-items: baseline;
  gap: 8rpx;
}
.c-metric-val {
  font-size: 64rpx;
  font-weight: 800;
  line-height: 1;
}
.c-metric-val-small {
  font-size: 40rpx;
  font-weight: 700;
  color: #0f172a;
  line-height: 1;
}
.c-metric-unit {
  font-size: 22rpx;
  color: #94a3b8;
}

.c-threshold-bar-container {
  padding-bottom: 40rpx;
}
.c-threshold-track {
  width: 100%;
  height: 16rpx;
  background: #e2e8f0;
  border-radius: 8rpx;
  position: relative;
}
.c-threshold-fill {
  height: 100%;
  border-radius: 8rpx;
  transition: all 0.5s ease;
}
.c-threshold-marker {
  position: absolute;
  top: -8rpx;
  bottom: -8rpx;
  width: 4rpx;
  background: transparent;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.c-marker-line {
  width: 4rpx;
  height: 32rpx;
  background: #ef4444;
  border-radius: 2rpx;
  z-index: 2;
}
.c-marker-label {
  position: absolute;
  top: 40rpx;
  white-space: nowrap;
  font-size: 22rpx;
  color: #ef4444;
  font-weight: 600;
}

.c-filter-container {
  position: relative;
}
.c-dropdown-list {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8rpx;
  background: #fff;
  border-radius: 12rpx;
  box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.1);
  border: 1px solid rgba(0,0,0,0.05);
  z-index: 100;
  min-width: 140rpx;
  padding: 8rpx 0;
}
.c-dropdown-item {
  padding: 12rpx 24rpx;
  font-size: 24rpx;
  color: #475569;
  text-align: center;
  transition: all 0.2s;
}
.c-dropdown-item.active {
  color: #3b82f6;
  font-weight: 600;
  background: rgba(59, 130, 246, 0.05);
}

.c-filter-select {
  display: flex;
  align-items: center;
  gap: 4rpx;
  padding: 8rpx 20rpx;
  background: rgba(0,0,0,0.04);
  border-radius: 12rpx;
  font-size: 24rpx;
  color: #475569;
}
.c-filter-select .icon {
  font-size: 32rpx;
}

.c-donut-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40rpx;
  padding: 20rpx 0;
}
.c-donut-chart {
  width: 240rpx;
  height: 240rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;
  transition: all 0.5s;
}
.c-donut-inner {
  width: 170rpx;
  height: 170rpx;
  background: #fff;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 2rpx 8rpx rgba(0,0,0,0.05);
}
.c-donut-inner-label {
  font-size: 22rpx;
  color: #64748b;
}
.c-donut-inner-val {
  font-size: 26rpx;
  font-weight: 700;
  color: #0f172a;
  margin-top: 4rpx;
}

.c-donut-legend {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24rpx 16rpx;
}
.c-legend-item {
  display: flex;
  align-items: flex-start;
  gap: 12rpx;
}
.c-legend-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 4rpx;
  margin-top: 6rpx;
  flex-shrink: 0;
}
.c-legend-text {
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}
.c-legend-name {
  font-size: 22rpx;
  color: #64748b;
}
.c-legend-pct {
  font-size: 28rpx;
  font-weight: 700;
  color: #0f172a;
}

.carbon-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24rpx;
  margin-bottom: 24rpx;
}
.c-half-card {
  padding: 32rpx 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.c-half-title {
  font-size: 26rpx;
  color: #475569;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 32rpx;
  height: 72rpx;
}

.c-circle-progress {
  width: 160rpx;
  height: 160rpx;
  position: relative;
}
.c-circle-track {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.c-circle-inner {
  width: 120rpx;
  height: 120rpx;
  background: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 2rpx 8rpx rgba(0,0,0,0.05);
}
.c-circle-val {
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
}

.c-segment-control {
  display: flex;
  background: rgba(0,0,0,0.05);
  padding: 6rpx;
  border-radius: 12rpx;
}
.c-seg-btn {
  padding: 8rpx 24rpx;
  font-size: 24rpx;
  color: #64748b;
  border-radius: 8rpx;
  transition: all 0.2s;
}
.c-seg-btn.active {
  background: #fff;
  color: #0f172a;
  font-weight: 600;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
}

.c-dual-chart {
  display: flex;
  flex-direction: column;
}
.c-chart-legend {
  display: flex;
  justify-content: center;
  gap: 32rpx;
  margin-bottom: 32rpx;
}
.c-cl-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 22rpx;
  color: #64748b;
}
.c-cl-box {
  width: 20rpx;
  height: 20rpx;
  border-radius: 4rpx;
}
.c-cl-box.bg-blue { background: #3b82f6; }
.c-cl-box.bg-dark { background: #334155; }

.c-chart-bars-area {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 320rpx;
  padding-bottom: 40rpx;
  position: relative;
}
.c-chart-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  position: relative;
}
.c-bars-wrapper {
  flex: 1;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 4rpx;
}
.c-bar {
  width: 20rpx;
  border-radius: 4rpx 4rpx 0 0;
  min-height: 4rpx;
  transition: height 0.3s;
}
.c-bar.bar-energy { background: #3b82f6; }
.c-bar.bar-carbon { background: #334155; }

.c-x-label {
  position: absolute;
  bottom: -32rpx;
  font-size: 20rpx;
  color: #94a3b8;
  white-space: nowrap;
}
</style>
