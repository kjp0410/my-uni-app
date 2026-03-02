/**
 * Station and Device Types
 */

export interface StationConfig {
    hasPV?: boolean;
    hasESS?: boolean;
    hasEVSE?: boolean;
    hasBuildingLoad?: boolean; // 是否对周边楼宇/工厂供电
}

/** 内侧智能电表 vs 电网侧电表数据（按日/月/年粒度） */
export interface BuildingMeterPeriod {
    gridMeterKwh: number;     // 电网侧电表读数 (kWh) — 实际从公网购电量
    internalMeterKwh: number; // 内侧电表读数   (kWh) — 建筑总用电量
    supplyKwh: number;        // 差值 = internal - grid  → 站点对建筑的供电量
    tariff: number;           // 电价 (元/kWh)
    savingsYuan: number;      // 折算节省电费 = supplyKwh × tariff
}

/** 建筑负荷电表完整数据 */
export interface BuildingMeterData {
    realtimePowerKw: number;  // 当前楼宇总用电功率 (kW)
    daily: BuildingMeterPeriod;
    monthly: BuildingMeterPeriod;
    yearly: BuildingMeterPeriod;
}

export interface Station {
    id: string;
    name: string;
    status: 'online' | 'alarm' | 'offline';
    address: string;
    image?: string;
    lat?: number;
    lng?: number;

    // Display Metrics (Formatted strings or raw numbers)
    pvPower?: string | number;
    storage?: string | number;
    chargers?: string | number;

    // Configuration
    config?: StationConfig;
}

export interface DeviceType {
    key: string;
    label: string;
    icon: string;
}

// Mock Data Types
export interface FlowData {
    grid: number;
    pv: number;
    battery: number;
    load: number;
    soc: number;
}

export interface PVMetrics {
    power: number;
    todayGen: number;
    efficiency: number;
    totalGen: number;
}

export interface BatteryMetrics {
    soc: number;
    soh: number;
    cycles: number;
    power: number;
    status: string;
}

export interface ChargerStatus {
    id: string;
    status: 'charging' | 'idle' | 'offline';
    power: number;
}
