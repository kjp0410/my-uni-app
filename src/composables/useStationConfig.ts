import { computed, ref, watch, type Ref } from 'vue';
import { stations, getStationOverviewData } from '@/mockData';
import type { StationConfig } from '@/types';

interface DeviceTab {
    key: 'pv' | 'battery' | 'charger';
    label: string;
    icon: string;
}

// 基于站点ID的动态数据钩子
export function useStationData(stationId: Ref<string>) {
    // 站点基本信息
    const station = computed(() => stations.find(s => s.id === stationId.value));

    // 站点概览数据（包含实时能流、设备状态等）
    const overviewData = computed(() => getStationOverviewData(stationId.value));

    // 站点配置
    const config = computed<StationConfig>(() => station.value?.config || {
        hasPV: true,
        hasESS: true,
        hasEVSE: true
    });

    // 可用设备Tab列表
    const availableTabs = computed<DeviceTab[]>(() => {
        const tabs: DeviceTab[] = [];
        if (config.value.hasPV) tabs.push({ key: 'pv', label: '光伏', icon: 'solar_power' });
        if (config.value.hasESS) tabs.push({ key: 'battery', label: '储能', icon: 'battery_full' });
        if (config.value.hasEVSE) tabs.push({ key: 'charger', label: '充电桩', icon: 'ev_station' });
        return tabs;
    });

    // 站点类型标签
    const stationTypeLabel = computed(() => {
        const c = config.value;
        if (c.hasPV && c.hasESS && c.hasEVSE) return '光储充';
        if (c.hasPV && c.hasESS) return '光储';
        if (c.hasPV) return '光伏';
        if (c.hasESS) return '储能';
        if (c.hasEVSE) return '充电';
        return '未知';
    });

    // 站点名称和状态
    const stationName = computed(() => station.value?.name || '未知站点');
    const stationStatus = computed(() => {
        const status = station.value?.status;
        if (status === 'online') return 'normal';
        if (status === 'alarm') return 'warning';
        return 'offline';
    });

    // 能流数据
    const flowData = computed(() => {
        const flow = overviewData.value?.realtime_flow;
        if (!flow) return { grid: 0, pv: 0, battery: 0, load: 0, soc: 0 };
        return {
            grid: flow.grid?.power_kw || 0,
            pv: flow.pv?.power_kw || 0,
            battery: Math.abs(flow.ess?.power_kw || 0), // Use absolute value, direction handled by status
            load: flow.ev_charger?.power_kw || 0,
            soc: flow.ess?.soc || 0,
            batteryStatus: flow.ess?.status || 'standby',
            gridStatus: (flow.grid?.power_kw || 0) > 0 ? 'buy' : 'sell'
        };
    });

    // 站点环境数据 (实时)
    const weatherData = ref({
        temperature: 26,
        irradiance: 0,
        weather: 'sunny'
    });

    const getWeatherType = (code: number): string => {
        if (code <= 3) return 'sunny'; // 0-3: Clear, mainly clear
        if (code <= 48) return 'cloudy'; // 45,48: Fog
        if (code <= 67) return 'rainy'; // 51-67: Drizzle, Rain
        if (code <= 77) return 'snowy'; // 71-77: Snow
        if (code <= 82) return 'rainy'; // 80-82: Showers
        if (code <= 86) return 'snowy'; // 85-86: Snow showers
        return 'sunny';
    };

    const fetchWeather = async () => {
        const s = station.value;
        if (!s || !s.lat || !s.lng) return;

        try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${s.lat}&longitude=${s.lng}&current=temperature_2m,weather_code&hourly=direct_normal_irradiance&timezone=auto&forecast_days=1`;
            const res = await new Promise<any>((resolve, reject) => {
                uni.request({
                    url,
                    success: (response) => resolve(response.data),
                    fail: (err) => reject(err)
                });
            });

            if (res && res.current) {
                // Update Temperature & Weather Code
                weatherData.value.temperature = Math.round(res.current.temperature_2m);
                weatherData.value.weather = getWeatherType(res.current.weather_code);

                // Update Irradiance (Find closest hour)
                if (res.hourly && res.hourly.time && res.hourly.direct_normal_irradiance) {
                    const now = new Date();
                    const currentHourStr = now.toISOString().slice(0, 13); // Match YYYY-MM-DDTHH
                    const index = res.hourly.time.findIndex((t: string) => t.startsWith(currentHourStr));
                    if (index !== -1) {
                        weatherData.value.irradiance = Math.round(res.hourly.direct_normal_irradiance[index]);
                    }
                }
            }
        } catch (e) {
            console.error('Weather fetch failed, using fallback', e);
        }
    };

    // Initial fetch and poller
    fetchWeather();
    const timer = setInterval(fetchWeather, 3600000); // 1 hour update

    // Watch station change to refetch
    watch(() => stationId.value, () => {
        fetchWeather();
    });

    // PV数据 - 适配新UI
    const pvMetrics = computed(() => {
        const pv = overviewData.value?.realtime_flow?.pv;
        if (!pv) return { power: 0, todayGen: 0, pr: 0, inverterCount: '0/0', status: '待机' };
        return {
            power: pv.power_kw,
            todayGen: pv.daily_energy_kwh,
            pr: 92.3, // 模拟PR值
            inverterCount: '5/5', // 模拟
            status: '发电中'
        };
    });

    // 储能数据 - 适配新UI
    const batteryMetrics = computed(() => {
        const ess = overviewData.value?.realtime_flow?.ess;
        if (!ess) return { soc: 0, soh: 0, temp: '0', power: 0, status: '待机', strategy: '削峰填谷' };
        const statusMap: Record<string, string> = {
            'charging': '充电',
            'discharging': '放电',
            'standby': '待机'
        };
        return {
            soc: ess.soc,
            soh: ess.soh,
            temp: '28~32°C', // 模拟
            power: Math.abs(ess.power_kw),
            status: statusMap[ess.status] || '待机',
            strategy: '削峰填谷'
        };
    });

    // 充电桩数据汇总 - 适配新UI
    const chargerMetrics = computed(() => {
        const ev = overviewData.value?.realtime_flow?.ev_charger;
        const statusMap: Record<string, string> = {
            'running': '运行中',
            'standby': '待机',
            'fault': '故障'
        };
        if (!ev) return { activeCount: 0, totalCount: 0, dailyOrders: 0, todayCharge: 0, power: 0, status: '待机' };
        return {
            activeCount: ev.active_guns,
            totalCount: ev.total_guns,
            dailyOrders: ev.daily_orders || 45, // Use real data or fallback
            todayCharge: ev.daily_charged_kwh || 680, // Use real data or fallback
            power: ev.power_kw,
            status: statusMap[ev.status] || '待机'
        };
    });

    // 电网数据 - 适配新UI
    const gridMetrics = computed(() => {
        const grid = overviewData.value?.realtime_flow?.grid;
        if (!grid) return { power: 0, todayBuy: 0, todaySell: 0, status: '闲置' };
        const power = grid.power_kw;
        return {
            power: Math.abs(power),
            todayBuy: 20, // 模拟
            todaySell: 185, // 模拟
            status: power > 0 ? '购电' : (power < 0 ? '售电' : '闲置')
        };
    });

    // 详细的充电桩列表（如果还需要的话）
    const chargers = computed(() => {
        const evData = overviewData.value?.realtime_flow?.ev_charger;
        if (!evData || evData.total_guns === 0) return [];
        const total = evData.total_guns;
        const active = evData.active_guns;
        const result = [];
        for (let i = 1; i <= total; i++) {
            const isActive = i <= active;
            const isOffline = i === 6;
            result.push({
                id: String(i).padStart(2, '0'),
                status: isOffline ? 'offline' : (isActive ? 'charging' : 'idle'),
                power: isActive && !isOffline ? Math.round(evData.power_kw / (active || 1)) : 0,
                statusIcon: isOffline ? 'power_off' : (isActive ? 'ev_station' : 'power')
            });
        }
        return result;
    });

    // 站点容量信息 - 格式化
    const siteData = computed(() => {
        const cap = overviewData.value?.site_info?.design_capacity;
        if (!cap) return { capacity: '0kWp', storageCapacity: '0kWh', chargerCount: '0枪' };
        return {
            capacity: `${cap.pv_kwp}kWp`,
            storageCapacity: `${cap.ess_capacity_kwh}kWh`,
            chargerCount: `${cap.charger_count}枪`
        };
    });

    return {
        station,
        stationName,
        stationStatus,
        config,
        availableTabs,
        stationTypeLabel,
        overviewData,
        flowData,
        pvMetrics,
        batteryMetrics,
        chargerMetrics,
        gridMetrics,
        chargers,
        siteData,
        weatherData
    };
}

// 保留原有的静态版本（传入静态ID）- 已废弃，但为了兼容性暂留，或者直接替换
export function useStationConfig(stationId: string) {
    // 简单包装
    const idRef = computed(() => stationId);
    return useStationData(idRef);
}

export default useStationConfig;
