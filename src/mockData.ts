import type { Station, Alarm } from '@/types';

export const stations: Station[] = [
  {
    id: '1',
    name: '上海张江高科技园区',
    address: '上海市浦东新区张江高科技园区祖冲之路2288号',
    status: 'online',
    pvPower: '500 kWp',
    storage: '1000 kWh',
    chargers: '10 台',
    image: '/static/stations/station_1.jpg',
    coordinates: { x: 85, y: 45 },
    lat: 31.2304,
    lng: 121.4737,
    config: { hasPV: true, hasESS: true, hasEVSE: true, hasBuildingLoad: true }
  },
  {
    id: '2',
    name: '北京望京科技创业园',
    address: '北京市朝阳区望京科技园利泽西街7号',
    status: 'online',
    pvPower: '300 kWp',
    storage: '600 kWh',
    chargers: '--',
    image: '/static/stations/station_2.jpg',
    coordinates: { x: 70, y: 20 },
    lat: 39.9847,
    lng: 116.4761,
    config: { hasPV: true, hasESS: true, hasEVSE: false, hasBuildingLoad: true }
  },
  {
    id: '3',
    name: '深圳南山软件产业基地',
    address: '深圳市南山区科技园南区高新南一道008号',
    status: 'alarm',
    pvPower: '800 kWp',
    storage: '--',
    chargers: '--',
    image: '/static/stations/station_3.jpg',
    coordinates: { x: 75, y: 85 },
    lat: 22.5431,
    lng: 114.0579,
    config: { hasPV: true, hasESS: false, hasEVSE: false, hasBuildingLoad: true }
  },
  {
    id: '4',
    name: '杭州西湖数字娱乐产业园',
    address: '杭州市西湖区文三路90号',
    status: 'online',
    pvPower: '200 kWp',
    storage: '500 kWh',
    chargers: '8 台',
    image: '/static/stations/station_4.jpg',
    coordinates: { x: 80, y: 55 },
    lat: 30.2741,
    lng: 120.1551,
    config: { hasPV: true, hasESS: true, hasEVSE: true, hasBuildingLoad: true }
  },
  {
    id: '5',
    name: '成都高新天府软件园',
    address: '成都市高新区天府大道北段1700号',
    status: 'online',
    pvPower: '150 kWp',
    storage: '300 kWh',
    chargers: '--',
    image: '/static/stations/station_1.jpg',
    coordinates: { x: 35, y: 55 },
    lat: 30.5728,
    lng: 104.0668,
    config: { hasPV: true, hasESS: true, hasEVSE: false, hasBuildingLoad: true }
  },
  {
    id: '6',
    name: '广州天河智慧城',
    address: '广州市天河区珠江新城华夏路30号',
    status: 'offline',
    pvPower: '600 kWp',
    storage: '--',
    chargers: '--',
    image: '/static/stations/station_2.jpg',
    coordinates: { x: 70, y: 80 },
    lat: 23.1291,
    lng: 113.2644,
    config: { hasPV: true, hasESS: false, hasEVSE: false, hasBuildingLoad: true }
  }
];

export const alarms: Alarm[] = [
  {
    id: '1',
    device: '逆变器 #4 - 北翼',
    location: '#INV-004',
    time: '10:42',
    message: '直流输入电压过低',
    code: '#INV-004',
    status: 'pending',
    level: 'critical'
  },
  {
    id: '2',
    device: '变压器箱 B',
    location: '#TRX-022',
    time: '09:15',
    message: '内部温度告警 (>85°C)',
    code: '#TRX-022',
    status: 'processing',
    level: 'warning'
  },
  {
    id: '3',
    device: '充电桩 #02',
    location: '#CP-002',
    time: '昨天',
    message: '通信故障',
    code: '#CP-002',
    status: 'pending',
    level: 'info'
  },
  {
    id: '4',
    device: '储能单元 #1',
    location: 'M. Scott',
    time: '昨天',
    message: '检测到电芯不平衡',
    code: '#BAT-001',
    status: 'processing',
    level: 'critical',
    user: 'M. Scott'
  },
  {
    id: '5',
    device: '安全门 A',
    location: '#SEC-A',
    time: '2天前',
    message: '门禁传感器故障',
    code: '#SEC-A',
    status: 'resolved',
    level: 'info'
  }
];

// Mock data for charts
export const powerLoadData = [
  { time: '00:00', generation: 0, load: 10 },
  { time: '04:00', generation: 0, load: 15 },
  { time: '08:00', generation: 20, load: 25 },
  { time: '12:00', generation: 85, load: 40 },
  { time: '16:00', generation: 60, load: 55 },
  { time: '20:00', generation: 10, load: 70 },
  { time: '24:00', generation: 0, load: 30 },
];

export const financeData = [
  { name: '1月', income: 80, expense: 60 },
  { name: '2月', income: 110, expense: 70 },
  { name: '3月', income: 130, expense: 65 },
  { name: '4月', income: 100, expense: 80 },
  { name: '5月', income: 140, expense: 90 },
  { name: '6月', income: 160, expense: 95 },
];

export const costBreakdown = [
  { name: '电费支出', value: 60, fill: '#0f7ae6' },
  { name: '维护支出', value: 25, fill: '#60a5fa' },
  { name: '运营支出', value: 15, fill: '#93c5fd' },
];

// New data for the 3 charts
export const pvRealtimeData = [
  { time: '00:00', value: 0.8 },
  { time: '04:00', value: 1.5 },
  { time: '08:00', value: 3.2 },
  { time: '12:00', value: 4.0 },
  { time: '16:00', value: 3.5 },
  { time: '18:00', value: 5.5 }, // Peak near end as per screenshot style
  { time: '20:00', value: 4.8 },
  { time: '24:00', value: 5.2 },
];

export const batteryCycleData = [
  { time: '00:00', charge: 20, discharge: 15 },
  { time: '04:00', charge: 22, discharge: 14 },
  { time: '08:00', charge: 25, discharge: 10 },
  { time: '12:00', charge: 26, discharge: 8 },
  { time: '16:00', charge: 24, discharge: 10 },
  { time: '20:00', charge: 21, discharge: 12 },
  { time: '24:00', charge: 22, discharge: 11 },
];

export const chargerUtilizationData = [
  { day: '周一', value: 45 },
  { day: '周二', value: 52 },
  { day: '周三', value: 58 },
  { day: '周四', value: 65 },
  { day: '周五', value: 50 },
  { day: '周六', value: 72 },
  { day: '周日', value: 75 },
];

// 财务分析完整数据
export const financialAnalysisData = {
  // 核心收益 Header
  header: {
    totalRevenue: 124592.45,        // 本年累计总收益
    monthOverMonth: 12.5,           // 环比增长率 %
    co2Reduction: 86.5,             // 累计减排CO₂ (吨)
  },

  // 关键指标 Bento Grid (2x2)
  keyMetrics: {
    roi: 18.4,                      // 投资回报率 %
    staticPayback: 6.8,             // 静态回收期 (年)
    pvSelfUseRate: 82,              // 光伏自用率 %
    avgChargerUtilization: 68,      // 平均充电利用率 %
    batteryCycles: 235,             // 储能循环次数
  },

  // 收益构成分析（日/月/年）
  revenueBreakdown: {
    daily: {
      chargingServiceFee: 850,      // 充电服务费收入 (hasEVSE)
      peakValleyArbitrage: 680,     // 峰谷套利收入 (hasESS)
      pvSelfUseSavings: 520,        // 光伏自用节省 (hasPV)
      pvGridExport: 180,            // 光伏余电上网 (hasPV)
      total: 2230
    },
    monthly: {
      chargingServiceFee: 25500,
      peakValleyArbitrage: 20400,
      pvSelfUseSavings: 15600,
      pvGridExport: 5400,
      total: 66900
    },
    yearly: {
      chargingServiceFee: 306000,
      peakValleyArbitrage: 244800,
      pvSelfUseSavings: 187200,
      pvGridExport: 64800,
      total: 802800
    }
  },

  // 月度财务数据 (用于组合图)
  monthlyData: [
    { month: '1月', income: 8000, expense: 6000, cumulativeProfit: 2000 },
    { month: '2月', income: 11000, expense: 7000, cumulativeProfit: 6000 },
    { month: '3月', income: 13000, expense: 6500, cumulativeProfit: 12500 },
    { month: '4月', income: 10000, expense: 8000, cumulativeProfit: 14500 },
    { month: '5月', income: 14000, expense: 9000, cumulativeProfit: 19500 },
    { month: '6月', income: 16000, expense: 9500, cumulativeProfit: 26000 },
    { month: '7月', income: 15500, expense: 8500, cumulativeProfit: 33000 },
    { month: '8月', income: 17000, expense: 9000, cumulativeProfit: 41000 },
    { month: '9月', income: 14500, expense: 8000, cumulativeProfit: 47500 },
    { month: '10月', income: 13000, expense: 7500, cumulativeProfit: 53000 },
    { month: '11月', income: 12000, expense: 7000, cumulativeProfit: 58000 },
    { month: '12月', income: 18000, expense: 10000, cumulativeProfit: 66000 },
  ],

  // 年度财务数据 (用于年度视图)
  yearlyData: [
    { year: '2022', income: 98000, expense: 72000, cumulativeProfit: 26000 },
    { year: '2023', income: 115000, expense: 78000, cumulativeProfit: 63000 },
    { year: '2024', income: 124592, expense: 82000, cumulativeProfit: 105592 },
  ],
};

// 站点概览数据类型接口
interface StationOverviewDataType {
  site_info: {
    name: string;
    status: 'normal' | 'warning' | 'fault';
    design_capacity: { pv_kwp: number; ess_capacity_kwh: number; ess_power_kw: number; charger_count: number };
    environment: { weather: 'sunny' | 'cloudy' | 'rainy'; irradiance: number; temperature: number };
  };
  realtime_flow: {
    pv: { power_kw: number; daily_energy_kwh: number; status: 'generating' | 'standby' | 'fault'; pr_value: number; inverter_online: number; inverter_total: number };
    grid: { power_kw: number; daily_import_kwh: number; daily_export_kwh: number; status: 'exporting' | 'importing' | 'idle' };
    ess: { power_kw: number; soc: number; soh: number; status: 'charging' | 'discharging' | 'standby'; temp_max: number; temp_min: number; strategy: 'peak_shaving' | 'demand_response' | 'backup' };
    ev_charger: { power_kw: number; daily_charged_kwh: number; active_guns: number; total_guns: number; daily_orders: number; status: 'running' | 'standby' | 'fault' };
  };
  energy_flows: Array<{ from: string; to: string; power_kw: number; active: boolean }>;
}

// 站点概览数据（站点1作为默认）
export const stationOverviewData: StationOverviewDataType = {
  site_info: {
    name: "上海张江高科技园区",
    status: "normal",
    design_capacity: { pv_kwp: 500, ess_capacity_kwh: 1000, ess_power_kw: 200, charger_count: 10 },
    environment: { weather: "sunny", irradiance: 920, temperature: 26 }
  },
  realtime_flow: {
    pv: { power_kw: 385.2, daily_energy_kwh: 1520.5, status: "generating", pr_value: 92.3, inverter_online: 5, inverter_total: 5 },
    grid: { power_kw: 45.8, daily_import_kwh: 20.0, daily_export_kwh: 185.0, status: "exporting" },
    ess: { power_kw: 85.0, soc: 72, soh: 98, status: "charging", temp_max: 32, temp_min: 28, strategy: "peak_shaving" },
    ev_charger: { power_kw: 254.4, daily_charged_kwh: 680.0, active_guns: 7, total_guns: 10, daily_orders: 45, status: "running" }
  },
  energy_flows: [
    { from: "pv", to: "ems", power_kw: 385.2, active: true },
    { from: "ems", to: "grid", power_kw: 45.8, active: true },
    { from: "ems", to: "ess", power_kw: 85.0, active: true },
    { from: "ems", to: "ev_charger", power_kw: 254.4, active: true }
  ]
};

// 每个站点的概览数据
const stationOverviewDataMap: Record<string, StationOverviewDataType> = {
  '1': stationOverviewData,
  '2': {
    site_info: { name: "北京望京科技创业园", status: "normal" as const, design_capacity: { pv_kwp: 300, ess_capacity_kwh: 600, ess_power_kw: 100, charger_count: 0 }, environment: { weather: "cloudy" as const, irradiance: 650, temperature: 18 } },
    realtime_flow: { pv: { power_kw: 168.5, daily_energy_kwh: 720.3, status: "generating" as const, pr_value: 88.6, inverter_online: 3, inverter_total: 3 }, grid: { power_kw: 32.5, daily_import_kwh: 45.0, daily_export_kwh: 120.0, status: "exporting" as const }, ess: { power_kw: 136.0, soc: 45, soh: 97, status: "discharging" as const, temp_max: 28, temp_min: 24, strategy: "peak_shaving" as const }, ev_charger: { power_kw: 0, daily_charged_kwh: 0, active_guns: 0, total_guns: 0, daily_orders: 0, status: "standby" as const } },
    energy_flows: [{ from: "pv", to: "ems", power_kw: 168.5, active: true }, { from: "ess", to: "ems", power_kw: 136.0, active: true }, { from: "ems", to: "grid", power_kw: 32.5, active: true }]
  },
  '3': {
    site_info: { name: "深圳南山软件产业基地", status: "warning" as const, design_capacity: { pv_kwp: 800, ess_capacity_kwh: 0, ess_power_kw: 0, charger_count: 0 }, environment: { weather: "sunny" as const, irradiance: 980, temperature: 32 } },
    realtime_flow: { pv: { power_kw: 625.8, daily_energy_kwh: 2850.0, status: "generating" as const, pr_value: 85.2, inverter_online: 7, inverter_total: 8 }, grid: { power_kw: 625.8, daily_import_kwh: 0, daily_export_kwh: 2850.0, status: "exporting" as const }, ess: { power_kw: 0, soc: 0, soh: 0, status: "standby" as const, temp_max: 0, temp_min: 0, strategy: "peak_shaving" as const }, ev_charger: { power_kw: 0, daily_charged_kwh: 0, active_guns: 0, total_guns: 0, daily_orders: 0, status: "standby" as const } },
    energy_flows: [{ from: "pv", to: "ems", power_kw: 625.8, active: true }, { from: "ems", to: "grid", power_kw: 625.8, active: true }]
  },
  '4': {
    site_info: { name: "杭州西湖数字娱乐产业园", status: "normal" as const, design_capacity: { pv_kwp: 200, ess_capacity_kwh: 500, ess_power_kw: 100, charger_count: 8 }, environment: { weather: "cloudy" as const, irradiance: 580, temperature: 22 } },
    realtime_flow: { pv: { power_kw: 95.2, daily_energy_kwh: 420.5, status: "generating" as const, pr_value: 90.1, inverter_online: 2, inverter_total: 2 }, grid: { power_kw: 15.8, daily_import_kwh: 85.0, daily_export_kwh: 25.0, status: "importing" as const }, ess: { power_kw: 45.0, soc: 82, soh: 99, status: "discharging" as const, temp_max: 30, temp_min: 26, strategy: "demand_response" as const }, ev_charger: { power_kw: 156.0, daily_charged_kwh: 380.0, active_guns: 5, total_guns: 8, daily_orders: 32, status: "running" as const } },
    energy_flows: [{ from: "pv", to: "ems", power_kw: 95.2, active: true }, { from: "ess", to: "ems", power_kw: 45.0, active: true }, { from: "grid", to: "ems", power_kw: 15.8, active: true }, { from: "ems", to: "ev_charger", power_kw: 156.0, active: true }]
  },
  '5': {
    site_info: { name: "成都高新天府软件园", status: "normal" as const, design_capacity: { pv_kwp: 150, ess_capacity_kwh: 300, ess_power_kw: 60, charger_count: 0 }, environment: { weather: "rainy" as const, irradiance: 320, temperature: 20 } },
    realtime_flow: { pv: { power_kw: 35.8, daily_energy_kwh: 180.0, status: "generating" as const, pr_value: 75.2, inverter_online: 2, inverter_total: 2 }, grid: { power_kw: 24.2, daily_import_kwh: 120.0, daily_export_kwh: 15.0, status: "importing" as const }, ess: { power_kw: 60.0, soc: 35, soh: 96, status: "discharging" as const, temp_max: 26, temp_min: 22, strategy: "backup" as const }, ev_charger: { power_kw: 0, daily_charged_kwh: 0, active_guns: 0, total_guns: 0, daily_orders: 0, status: "standby" as const } },
    energy_flows: [{ from: "pv", to: "ems", power_kw: 35.8, active: true }, { from: "ess", to: "ems", power_kw: 60.0, active: true }, { from: "grid", to: "ems", power_kw: 24.2, active: true }]
  },
  '6': {
    site_info: { name: "广州天河智慧城", status: "fault" as const, design_capacity: { pv_kwp: 600, ess_capacity_kwh: 0, ess_power_kw: 0, charger_count: 0 }, environment: { weather: "sunny" as const, irradiance: 890, temperature: 30 } },
    realtime_flow: { pv: { power_kw: 0, daily_energy_kwh: 850.0, status: "fault" as const, pr_value: 0, inverter_online: 0, inverter_total: 6 }, grid: { power_kw: 0, daily_import_kwh: 0, daily_export_kwh: 850.0, status: "idle" as const }, ess: { power_kw: 0, soc: 0, soh: 0, status: "standby" as const, temp_max: 0, temp_min: 0, strategy: "peak_shaving" as const }, ev_charger: { power_kw: 0, daily_charged_kwh: 0, active_guns: 0, total_guns: 0, daily_orders: 0, status: "standby" as const } },
    energy_flows: []
  }
};

// 根据站点ID获取站点概览数据
export const getStationOverviewData = (stationId: string) => {
  return stationOverviewDataMap[stationId] || stationOverviewData;
};

// 设备深度分析数据 (Device Deep Dive Diagnostic)
export const deviceAnalysisData = {
  header: {
    comms: { type: '4G', signalStrength: -80 }, // dBm
    systemState: 'Grid-Connected', // Grid-Connected, Islanding, Fault
    activeAlarms: 0
  },
  battery: {
    // 电芯一致性
    cellConsistency: {
      minVoltage: 3.21,
      maxVoltage: 3.26,
      delta: 0.05,
      threshold: 0.1 // 告警阈值
    },
    // 温度热力图 (8行 x 12列 = 96个电芯)
    thermalMatrix: (() => {
      const cells = [];
      for (let row = 1; row <= 8; row++) {
        for (let col = 1; col <= 12; col++) {
          // 基础温度 25-35°C，随机波动
          let baseTemp = 25 + Math.random() * 10;
          // 模拟几个热点
          if ((row === 3 && col === 7) || (row === 6 && col === 4)) {
            baseTemp = 42 + Math.random() * 8; // 热点 40-50°C
          }
          if (row === 5 && col === 10) {
            baseTemp = 48 + Math.random() * 5; // 超限热点
          }
          cells.push({
            id: `${row}-${col}`,
            row,
            col,
            temp: Math.round(baseTemp * 10) / 10,
            voltage: 3.2 + Math.random() * 0.1
          });
        }
      }
      return cells;
    })(),
    // 温度统计
    tempStats: {
      min: 24.5,
      max: 51.2,
      avg: 29.8,
      hotspots: 3
    }
  },
  inverter: {
    dc: {
      voltage: 750.5, // V
      current: 120.2, // A
      power: 90.2     // kW
    },
    ac: {
      voltage: 380.1, // V
      frequency: 50.02, // Hz
      powerFactor: 0.99
    },
    igbtTemp: 68.5, // °C
    onlineCount: 5,
    totalCount: 5
  },
  charger: {
    guns: [
      { id: '01', state: 'Charging', power: 62.5, soc: 45, current: 150, voltage: 400, orderId: 'ORD20260106001' },
      { id: '02', state: 'Idle', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
      { id: '03', state: 'Charging', power: 58.2, soc: 72, current: 145, voltage: 401, orderId: 'ORD20260106002' },
      { id: '04', state: 'Charging', power: 45.0, soc: 28, current: 112, voltage: 400, orderId: 'ORD20260106003' },
      { id: '05', state: 'Fault', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
      { id: '06', state: 'Idle', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
      { id: '07', state: 'Charging', power: 120.0, soc: 55, current: 300, voltage: 400, orderId: 'ORD20260106004' },
      { id: '08', state: 'Offline', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
      { id: '09', state: 'Idle', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
      { id: '10', state: 'Charging', power: 80.5, soc: 88, current: 200, voltage: 402, orderId: 'ORD20260106005' },
      { id: '11', state: 'Fault', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
      { id: '12', state: 'Idle', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' }
    ]
  }
};

// 每个站点的财务分析数据
const stationFinancialDataMap: Record<string, typeof financialAnalysisData> = {
  '1': financialAnalysisData,
  '2': {
    header: { totalRevenue: 89500.80, monthOverMonth: 8.2, co2Reduction: 65.2 },
    keyMetrics: { roi: 15.8, staticPayback: 7.2, pvSelfUseRate: 78, avgChargerUtilization: 0, batteryCycles: 312 },
    revenueBreakdown: {
      daily: { chargingServiceFee: 0, peakValleyArbitrage: 580, pvSelfUseSavings: 420, pvGridExport: 150, total: 1150 },
      monthly: { chargingServiceFee: 0, peakValleyArbitrage: 17400, pvSelfUseSavings: 12600, pvGridExport: 4500, total: 34500 },
      yearly: { chargingServiceFee: 0, peakValleyArbitrage: 208800, pvSelfUseSavings: 151200, pvGridExport: 54000, total: 414000 }
    },
    monthlyData: [
      { month: '1月', income: 6500, expense: 4800, cumulativeProfit: 1700 },
      { month: '2月', income: 7200, expense: 5000, cumulativeProfit: 3900 },
      { month: '3月', income: 8500, expense: 5200, cumulativeProfit: 7200 },
      { month: '4月', income: 7800, expense: 5500, cumulativeProfit: 9500 },
      { month: '5月', income: 9200, expense: 5800, cumulativeProfit: 12900 },
      { month: '6月', income: 10500, expense: 6200, cumulativeProfit: 17200 },
      { month: '7月', income: 11200, expense: 6500, cumulativeProfit: 21900 },
      { month: '8月', income: 10800, expense: 6300, cumulativeProfit: 26400 },
      { month: '9月', income: 9500, expense: 5800, cumulativeProfit: 30100 },
      { month: '10月', income: 8200, expense: 5200, cumulativeProfit: 33100 },
      { month: '11月', income: 7500, expense: 5000, cumulativeProfit: 35600 },
      { month: '12月', income: 8800, expense: 5500, cumulativeProfit: 38900 },
    ],
    yearlyData: [
      { year: '2022', income: 78000, expense: 58000, cumulativeProfit: 20000 },
      { year: '2023', income: 85000, expense: 62000, cumulativeProfit: 43000 },
      { year: '2024', income: 89500, expense: 65000, cumulativeProfit: 67500 },
    ],
  },
  '3': {
    header: { totalRevenue: 156800.20, monthOverMonth: 15.8, co2Reduction: 125.5 },
    keyMetrics: { roi: 22.5, staticPayback: 4.5, pvSelfUseRate: 95, avgChargerUtilization: 0, batteryCycles: 0 },
    revenueBreakdown: {
      daily: { chargingServiceFee: 0, peakValleyArbitrage: 0, pvSelfUseSavings: 850, pvGridExport: 650, total: 1500 },
      monthly: { chargingServiceFee: 0, peakValleyArbitrage: 0, pvSelfUseSavings: 25500, pvGridExport: 19500, total: 45000 },
      yearly: { chargingServiceFee: 0, peakValleyArbitrage: 0, pvSelfUseSavings: 306000, pvGridExport: 234000, total: 540000 }
    },
    monthlyData: [
      { month: '1月', income: 10500, expense: 3200, cumulativeProfit: 7300 },
      { month: '2月', income: 11200, expense: 3500, cumulativeProfit: 15000 },
      { month: '3月', income: 13800, expense: 4000, cumulativeProfit: 24800 },
      { month: '4月', income: 14500, expense: 4200, cumulativeProfit: 35100 },
      { month: '5月', income: 15200, expense: 4500, cumulativeProfit: 45800 },
      { month: '6月', income: 16800, expense: 4800, cumulativeProfit: 57800 },
      { month: '7月', income: 17500, expense: 5000, cumulativeProfit: 70300 },
      { month: '8月', income: 16200, expense: 4800, cumulativeProfit: 81700 },
      { month: '9月', income: 14800, expense: 4500, cumulativeProfit: 92000 },
      { month: '10月', income: 13500, expense: 4200, cumulativeProfit: 101300 },
      { month: '11月', income: 12200, expense: 3800, cumulativeProfit: 109700 },
      { month: '12月', income: 14800, expense: 4200, cumulativeProfit: 120300 },
    ],
    yearlyData: [
      { year: '2022', income: 135000, expense: 45000, cumulativeProfit: 90000 },
      { year: '2023', income: 148000, expense: 48000, cumulativeProfit: 190000 },
      { year: '2024', income: 156800, expense: 52000, cumulativeProfit: 294800 },
    ],
  },
  '4': {
    header: { totalRevenue: 78650.35, monthOverMonth: 5.6, co2Reduction: 48.2 },
    keyMetrics: { roi: 14.2, staticPayback: 8.5, pvSelfUseRate: 68, avgChargerUtilization: 72, batteryCycles: 280 },
    revenueBreakdown: {
      daily: { chargingServiceFee: 620, peakValleyArbitrage: 480, pvSelfUseSavings: 380, pvGridExport: 120, total: 1600 },
      monthly: { chargingServiceFee: 18600, peakValleyArbitrage: 14400, pvSelfUseSavings: 11400, pvGridExport: 3600, total: 48000 },
      yearly: { chargingServiceFee: 223200, peakValleyArbitrage: 172800, pvSelfUseSavings: 136800, pvGridExport: 43200, total: 576000 }
    },
    monthlyData: [
      { month: '1月', income: 5200, expense: 3800, cumulativeProfit: 1400 },
      { month: '2月', income: 5800, expense: 4000, cumulativeProfit: 3200 },
      { month: '3月', income: 6500, expense: 4200, cumulativeProfit: 5500 },
      { month: '4月', income: 6200, expense: 4500, cumulativeProfit: 7200 },
      { month: '5月', income: 7200, expense: 4800, cumulativeProfit: 9600 },
      { month: '6月', income: 7800, expense: 5000, cumulativeProfit: 12400 },
      { month: '7月', income: 8200, expense: 5200, cumulativeProfit: 15400 },
      { month: '8月', income: 7500, expense: 5000, cumulativeProfit: 17900 },
      { month: '9月', income: 6800, expense: 4800, cumulativeProfit: 19900 },
      { month: '10月', income: 6200, expense: 4500, cumulativeProfit: 21600 },
      { month: '11月', income: 5800, expense: 4200, cumulativeProfit: 23200 },
      { month: '12月', income: 6800, expense: 4500, cumulativeProfit: 25500 },
    ],
    yearlyData: [
      { year: '2022', income: 65000, expense: 48000, cumulativeProfit: 17000 },
      { year: '2023', income: 72000, expense: 52000, cumulativeProfit: 37000 },
      { year: '2024', income: 78650, expense: 55000, cumulativeProfit: 60650 },
    ],
  },
  '5': {
    header: { totalRevenue: 42350.60, monthOverMonth: -2.5, co2Reduction: 32.8 },
    keyMetrics: { roi: 10.5, staticPayback: 9.8, pvSelfUseRate: 62, avgChargerUtilization: 0, batteryCycles: 195 },
    revenueBreakdown: {
      daily: { chargingServiceFee: 0, peakValleyArbitrage: 320, pvSelfUseSavings: 280, pvGridExport: 100, total: 700 },
      monthly: { chargingServiceFee: 0, peakValleyArbitrage: 9600, pvSelfUseSavings: 8400, pvGridExport: 3000, total: 21000 },
      yearly: { chargingServiceFee: 0, peakValleyArbitrage: 115200, pvSelfUseSavings: 100800, pvGridExport: 36000, total: 252000 }
    },
    monthlyData: [
      { month: '1月', income: 3200, expense: 2500, cumulativeProfit: 700 },
      { month: '2月', income: 3500, expense: 2600, cumulativeProfit: 1600 },
      { month: '3月', income: 3800, expense: 2800, cumulativeProfit: 2600 },
      { month: '4月', income: 3600, expense: 2900, cumulativeProfit: 3300 },
      { month: '5月', income: 4200, expense: 3000, cumulativeProfit: 4500 },
      { month: '6月', income: 4500, expense: 3200, cumulativeProfit: 5800 },
      { month: '7月', income: 4200, expense: 3100, cumulativeProfit: 6900 },
      { month: '8月', income: 3800, expense: 3000, cumulativeProfit: 7700 },
      { month: '9月', income: 3500, expense: 2800, cumulativeProfit: 8400 },
      { month: '10月', income: 3200, expense: 2600, cumulativeProfit: 9000 },
      { month: '11月', income: 3000, expense: 2500, cumulativeProfit: 9500 },
      { month: '12月', income: 3500, expense: 2700, cumulativeProfit: 10300 },
    ],
    yearlyData: [
      { year: '2022', income: 38000, expense: 28000, cumulativeProfit: 10000 },
      { year: '2023', income: 40000, expense: 30000, cumulativeProfit: 20000 },
      { year: '2024', income: 42350, expense: 32000, cumulativeProfit: 30350 },
    ],
  },
  '6': {
    header: { totalRevenue: 28500.00, monthOverMonth: -45.2, co2Reduction: 18.5 },
    keyMetrics: { roi: 5.2, staticPayback: 15.2, pvSelfUseRate: 0, avgChargerUtilization: 0, batteryCycles: 0 },
    revenueBreakdown: {
      daily: { chargingServiceFee: 0, peakValleyArbitrage: 0, pvSelfUseSavings: 0, pvGridExport: 0, total: 0 },
      monthly: { chargingServiceFee: 0, peakValleyArbitrage: 0, pvSelfUseSavings: 0, pvGridExport: 0, total: 0 },
      yearly: { chargingServiceFee: 0, peakValleyArbitrage: 0, pvSelfUseSavings: 0, pvGridExport: 0, total: 0 }
    },
    monthlyData: [
      { month: '1月', income: 8500, expense: 2500, cumulativeProfit: 6000 },
      { month: '2月', income: 9200, expense: 2800, cumulativeProfit: 12400 },
      { month: '3月', income: 10500, expense: 3000, cumulativeProfit: 19900 },
      { month: '4月', income: 0, expense: 3500, cumulativeProfit: 16400 },
      { month: '5月', income: 0, expense: 3500, cumulativeProfit: 12900 },
      { month: '6月', income: 0, expense: 3500, cumulativeProfit: 9400 },
      { month: '7月', income: 0, expense: 3500, cumulativeProfit: 5900 },
      { month: '8月', income: 0, expense: 3500, cumulativeProfit: 2400 },
      { month: '9月', income: 0, expense: 3500, cumulativeProfit: -1100 },
      { month: '10月', income: 0, expense: 3500, cumulativeProfit: -4600 },
      { month: '11月', income: 0, expense: 3500, cumulativeProfit: -8100 },
      { month: '12月', income: 0, expense: 3500, cumulativeProfit: -11600 },
    ],
    yearlyData: [
      { year: '2022', income: 95000, expense: 35000, cumulativeProfit: 60000 },
      { year: '2023', income: 102000, expense: 38000, cumulativeProfit: 124000 },
      { year: '2024', income: 28500, expense: 42000, cumulativeProfit: 110500 },
    ],
  },
};

// 根据站点ID获取财务分析数据
export const getStationFinancialData = (stationId: string) => {
  return stationFinancialDataMap[stationId] || financialAnalysisData;
};

// 每个站点的设备分析数据
const stationDeviceDataMap: Record<string, typeof deviceAnalysisData> = {
  '1': deviceAnalysisData,
  '2': {
    header: { comms: { type: '4G', signalStrength: -72 }, systemState: 'Grid-Connected', activeAlarms: 1 },
    battery: {
      cellConsistency: { minVoltage: 3.18, maxVoltage: 3.25, delta: 0.07, threshold: 0.1 },
      thermalMatrix: Array.from({ length: 96 }, (_, i) => ({
        id: `${Math.floor(i / 12) + 1}-${(i % 12) + 1}`, row: Math.floor(i / 12) + 1, col: (i % 12) + 1,
        temp: 26 + Math.random() * 8, voltage: 3.18 + Math.random() * 0.07
      })),
      tempStats: { min: 22.5, max: 38.2, avg: 28.5, hotspots: 1 }
    },
    inverter: { dc: { voltage: 720.2, current: 110.5, power: 79.6 }, ac: { voltage: 378.5, frequency: 50.01, powerFactor: 0.98 }, igbtTemp: 62.3, onlineCount: 3, totalCount: 3 },
    charger: { guns: [] }
  },
  '3': {
    header: { comms: { type: '4G', signalStrength: -85 }, systemState: 'Warning', activeAlarms: 2 },
    battery: { cellConsistency: { minVoltage: 0, maxVoltage: 0, delta: 0, threshold: 0 }, thermalMatrix: [], tempStats: { min: 0, max: 0, avg: 0, hotspots: 0 } },
    inverter: { dc: { voltage: 850.5, current: 185.2, power: 157.5 }, ac: { voltage: 382.1, frequency: 50.03, powerFactor: 0.995 }, igbtTemp: 72.8, onlineCount: 7, totalCount: 8 },
    charger: { guns: [] }
  },
  '4': {
    header: { comms: { type: '5G', signalStrength: -65 }, systemState: 'Grid-Connected', activeAlarms: 0 },
    battery: {
      cellConsistency: { minVoltage: 3.22, maxVoltage: 3.24, delta: 0.02, threshold: 0.1 },
      thermalMatrix: Array.from({ length: 96 }, (_, i) => ({
        id: `${Math.floor(i / 12) + 1}-${(i % 12) + 1}`, row: Math.floor(i / 12) + 1, col: (i % 12) + 1,
        temp: 28 + Math.random() * 4, voltage: 3.22 + Math.random() * 0.02
      })),
      tempStats: { min: 26.8, max: 32.5, avg: 29.2, hotspots: 0 }
    },
    inverter: { dc: { voltage: 680.5, current: 95.2, power: 64.8 }, ac: { voltage: 379.8, frequency: 49.99, powerFactor: 0.99 }, igbtTemp: 58.5, onlineCount: 2, totalCount: 2 },
    charger: {
      guns: [
        { id: '01', state: 'Charging', power: 55.2, soc: 62, current: 138, voltage: 400, orderId: 'ORD20260108001' },
        { id: '02', state: 'Charging', power: 48.5, soc: 35, current: 121, voltage: 401, orderId: 'ORD20260108002' },
        { id: '03', state: 'Idle', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
        { id: '04', state: 'Charging', power: 62.0, soc: 78, current: 155, voltage: 400, orderId: 'ORD20260108003' },
        { id: '05', state: 'Idle', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
        { id: '06', state: 'Charging', power: 45.8, soc: 42, current: 114, voltage: 402, orderId: 'ORD20260108004' },
        { id: '07', state: 'Idle', power: 0, soc: 0, current: 0, voltage: 0, orderId: '' },
        { id: '08', state: 'Charging', power: 58.2, soc: 55, current: 145, voltage: 401, orderId: 'ORD20260108005' },
      ]
    }
  },
  '5': {
    header: { comms: { type: '4G', signalStrength: -78 }, systemState: 'Grid-Connected', activeAlarms: 0 },
    battery: {
      cellConsistency: { minVoltage: 3.19, maxVoltage: 3.23, delta: 0.04, threshold: 0.1 },
      thermalMatrix: Array.from({ length: 48 }, (_, i) => ({
        id: `${Math.floor(i / 8) + 1}-${(i % 8) + 1}`, row: Math.floor(i / 8) + 1, col: (i % 8) + 1,
        temp: 24 + Math.random() * 6, voltage: 3.19 + Math.random() * 0.04
      })),
      tempStats: { min: 22.2, max: 30.5, avg: 26.8, hotspots: 0 }
    },
    inverter: { dc: { voltage: 620.8, current: 58.2, power: 36.1 }, ac: { voltage: 380.2, frequency: 50.00, powerFactor: 0.98 }, igbtTemp: 52.5, onlineCount: 2, totalCount: 2 },
    charger: { guns: [] }
  },
  '6': {
    header: { comms: { type: 'Offline', signalStrength: 0 }, systemState: 'Fault', activeAlarms: 5 },
    battery: { cellConsistency: { minVoltage: 0, maxVoltage: 0, delta: 0, threshold: 0 }, thermalMatrix: [], tempStats: { min: 0, max: 0, avg: 0, hotspots: 0 } },
    inverter: { dc: { voltage: 0, current: 0, power: 0 }, ac: { voltage: 0, frequency: 0, powerFactor: 0 }, igbtTemp: 0, onlineCount: 0, totalCount: 6 },
    charger: { guns: [] }
  }
};

// 根据站点ID获取设备分析数据
export const getStationDeviceData = (stationId: string) => {
  return stationDeviceDataMap[stationId] || deviceAnalysisData;
};

import type { BuildingMeterData } from '@/types/station';

export const getBuildingMeterData = (stationId: string): BuildingMeterData => {
  const fin = getStationFinancialData(stationId);
  const tariff = 0.92;

  const genData = (rev: number, fallbackPower: number) => {
    const savings = rev || 0;
    const supplyKwh = Math.round(savings / tariff);
    const gridMeterKwh = Math.round(supplyKwh * 0.4);
    const internalMeterKwh = gridMeterKwh + supplyKwh;
    return {
      gridMeterKwh,
      internalMeterKwh,
      supplyKwh,
      tariff,
      savingsYuan: savings
    };
  };

  return {
    realtimePowerKw: 168.4,
    daily: genData(fin.revenueBreakdown.daily.pvSelfUseSavings, 100),
    monthly: genData(fin.revenueBreakdown.monthly.pvSelfUseSavings, 3000),
    yearly: genData(fin.revenueBreakdown.yearly.pvSelfUseSavings, 36000),
  };
};
