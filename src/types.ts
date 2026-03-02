// 站点配置类型
export interface StationConfig {
    hasPV: boolean;
    hasESS: boolean;
    hasEVSE: boolean;
    hasBuildingLoad?: boolean; // 是否对周边楼宇/工厂供电
}

export interface Station {
    id: string;
    name: string;
    address: string;
    status: 'online' | 'offline' | 'alarm';
    pvPower: string;
    storage: string;
    chargers: string;
    image: string;
    coordinates: { x: number; y: number };
    lat?: number;
    lng?: number;
    config: StationConfig;
}

export interface Alarm {
    id: string;
    device: string;
    location: string;
    time: string;
    message: string;
    code: string;
    status: 'pending' | 'processing' | 'resolved';
    level: 'critical' | 'warning' | 'info';
    user?: string;
}

export enum AnalysisViewMode {
    DEVICE = 'device',
    FINANCIAL = 'financial',
}

export interface ChartDataPoint {
    name: string;
    value1: number;
    value2?: number;
}

// 站点概览数据类型
export interface StationOverviewData {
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
