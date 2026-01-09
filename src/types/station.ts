/**
 * Station and Device Types
 */

export interface StationConfig {
    hasPV?: boolean;
    hasESS?: boolean;
    hasEVSE?: boolean;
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
