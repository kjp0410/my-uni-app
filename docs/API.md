# 光储充管理系统 API 接口文档

> 版本：1.0.0  
> 最后更新：2026-01-08

---

## 1. 站点管理

### 1.1 获取站点列表

```
GET /api/stations
```

**Response:**
```json
{
  "code": 200,
  "data": [
    {
      "id": "1",
      "name": "上海张江光储充示范站",
      "address": "上海市浦东新区张江高科技园区祖冲之路2288号",
      "status": "online",        // online | offline | alarm
      "pvPower": "500 kWp",
      "storage": "1000 kWh",
      "chargers": "10 台",
      "image": "/static/stations/station_1.jpg",
      "lat": 31.2304,
      "lng": 121.4737,
      "config": {
        "hasPV": true,
        "hasESS": true,
        "hasEVSE": true
      }
    }
  ]
}
```

---

### 1.2 获取站点概览数据

```
GET /api/stations/{stationId}/overview
```

**Response:**
```json
{
  "code": 200,
  "data": {
    "site_info": {
      "name": "上海张江光储充示范站",
      "status": "normal",       // normal | warning | fault
      "design_capacity": {
        "pv_kwp": 500,
        "ess_capacity_kwh": 1000,
        "ess_power_kw": 200,
        "charger_count": 10
      },
      "environment": {
        "weather": "sunny",     // sunny | cloudy | rainy
        "irradiance": 920,      // W/m²
        "temperature": 26       // °C
      }
    },
    "realtime_flow": {
      "pv": {
        "power_kw": 385.2,
        "daily_energy_kwh": 1520.5,
        "status": "generating", // generating | standby | fault
        "pr_value": 92.3,
        "inverter_online": 5,
        "inverter_total": 5
      },
      "grid": {
        "power_kw": 45.8,
        "daily_import_kwh": 20.0,
        "daily_export_kwh": 185.0,
        "status": "exporting"   // exporting | importing | idle
      },
      "ess": {
        "power_kw": 85.0,
        "soc": 72,              // %
        "soh": 98,              // %
        "status": "charging",   // charging | discharging | standby
        "temp_max": 32,
        "temp_min": 28,
        "strategy": "peak_shaving" // peak_shaving | demand_response | backup
      },
      "ev_charger": {
        "power_kw": 254.4,
        "daily_charged_kwh": 680.0,
        "active_guns": 7,
        "total_guns": 10,
        "daily_orders": 45,
        "status": "running"     // running | standby | fault
      }
    },
    "energy_flows": [
      { "from": "pv", "to": "ems", "power_kw": 385.2, "active": true },
      { "from": "ems", "to": "grid", "power_kw": 45.8, "active": true }
    ]
  }
}
```

---

## 2. 财务分析

### 2.1 获取站点财务分析数据

```
GET /api/stations/{stationId}/financial
```

**Response:**
```json
{
  "code": 200,
  "data": {
    "header": {
      "totalRevenue": 124592.45,
      "monthOverMonth": 12.5,     // %
      "co2Reduction": 86.5        // 吨
    },
    "keyMetrics": {
      "roi": 18.4,                // 投资回报率 %
      "staticPayback": 6.8,       // 回收期（年）
      "pvSelfUseRate": 82,        // 光伏自用率 %
      "avgChargerUtilization": 68,// 充电利用率 %
      "batteryCycles": 235        // 电池循环次数
    },
    "costSavings": {
      "peakValleyArbitrage": 28500,
      "pvSelfUseSavings": 12800,
      "demandChargeSavings": 3900,
      "total": 45200
    },
    "monthlyData": [
      { "month": "1月", "income": 8000, "expense": 6000, "cumulativeProfit": 2000 }
    ],
    "yearlyData": [
      { "year": "2022", "income": 98000, "expense": 72000, "cumulativeProfit": 26000 }
    ]
  }
}
```

---

## 3. 设备分析

### 3.1 获取站点设备分析数据

```
GET /api/stations/{stationId}/device-analysis
```

**Response:**
```json
{
  "code": 200,
  "data": {
    "header": {
      "comms": { "type": "4G", "signalStrength": -80 },
      "systemState": "Grid-Connected",
      "activeAlarms": 0
    },
    "battery": {
      "cellConsistency": {
        "minVoltage": 3.21,
        "maxVoltage": 3.26,
        "delta": 0.05,
        "threshold": 0.1
      },
      "thermalMatrix": [
        { "id": "1-1", "row": 1, "col": 1, "temp": 28.5, "voltage": 3.22 }
      ],
      "tempStats": {
        "min": 24.5,
        "max": 51.2,
        "avg": 29.8,
        "hotspots": 3
      }
    },
    "inverter": {
      "dc": { "voltage": 750.5, "current": 120.2, "power": 90.2 },
      "ac": { "voltage": 380.1, "frequency": 50.02, "powerFactor": 0.99 },
      "igbtTemp": 68.5,
      "onlineCount": 5,
      "totalCount": 5
    },
    "charger": {
      "guns": [
        {
          "id": "01",
          "state": "Charging",  // Charging | Idle | Fault | Offline
          "power": 62.5,
          "soc": 45,
          "current": 150,
          "voltage": 400,
          "orderId": "ORD20260106001"
        }
      ]
    }
  }
}
```

---

## 4. 告警管理

### 4.1 获取告警列表

```
GET /api/stations/{stationId}/alarms
```

**Query Parameters:**
| 参数 | 类型 | 说明 |
|------|------|------|
| status | string | 筛选状态: pending, processing, resolved |
| level | string | 筛选级别: critical, warning, info |

**Response:**
```json
{
  "code": 200,
  "data": [
    {
      "id": "1",
      "device": "逆变器 #4",
      "location": "#INV-004",
      "time": "2026-01-08T10:42:00+08:00",
      "message": "直流输入电压过低",
      "code": "#INV-004",
      "status": "pending",      // pending | processing | resolved
      "level": "critical",      // critical | warning | info
      "user": null
    }
  ]
}
```

---

## 5. 工单管理

### 5.1 获取工单列表

```
GET /api/stations/{stationId}/workorders
```

**Query Parameters:**
| 参数 | 类型 | 说明 |
|------|------|------|
| status | string | pending, processing, completed, cancelled |

**Response:**
```json
{
  "code": 200,
  "data": [
    {
      "id": "WO-20260107-001",
      "type": "auto",           // auto | manual
      "alarmId": "ALM-2024-0042",
      "stationId": "1",
      "stationName": "上海张江光储充示范站",
      "title": "电池簇温度过高告警",
      "description": "检测到#3电池簇温度超过安全阈值",
      "deviceId": "ESS-003",
      "deviceName": "储能PCS #3",
      "priority": "high",       // low | medium | high | urgent
      "status": "pending",      // pending | processing | completed | cancelled
      "createdAt": "2026-01-07T10:42:35+08:00",
      "confirmedAt": null,
      "completedAt": null,
      "confirmedBy": null,
      "completedBy": null,
      "completionNote": null
    }
  ]
}
```

### 5.2 创建工单

```
POST /api/workorders
```

**Request Body:**
```json
{
  "title": "充电桩定期维护",
  "description": "对05号充电桩进行季度例行维护检查",
  "deviceId": "EVSE-05",
  "deviceName": "充电桩 #05",
  "priority": "low",
  "type": "manual",
  "stationId": "1",
  "stationName": "上海张江光储充示范站"
}
```

### 5.3 确认工单

```
PUT /api/workorders/{orderId}/confirm
```

**Request Body:**
```json
{
  "confirmedBy": "张工"
}
```

### 5.4 完成工单

```
PUT /api/workorders/{orderId}/complete
```

**Request Body:**
```json
{
  "completedBy": "张工",
  "completionNote": "更换了充电枪头，清洁了散热风扇，测试正常"
}
```

### 5.5 删除/取消工单

```
DELETE /api/workorders/{orderId}
```

**Request Body:**
```json
{
  "cancellationReason": "重复工单"
}
```

---

## 6. 用户认证

### 6.1 用户登录

```
POST /api/auth/login
```

**Request Body:**
```json
{
  "username": "admin",
  "password": "******"
}
```

**Response:**
```json
{
  "code": 200,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "userInfo": {
      "id": "1",
      "name": "张三",
      "avatar": "/static/avatar/default.png",
      "role": "admin"
    }
  }
}
```

### 6.2 获取用户信息

```
GET /api/user/profile
```

**Headers:**
```
Authorization: Bearer {token}
```

---

## 7. 通用枚举值

### 站点状态
| 值 | 说明 |
|---|---|
| online | 在线 |
| offline | 离线 |
| alarm | 告警 |

### 工单优先级
| 值 | 说明 |
|---|---|
| low | 低 |
| medium | 中 |
| high | 高 |
| urgent | 紧急 |

### 工单状态
| 值 | 说明 |
|---|---|
| pending | 待确认 |
| processing | 处理中 |
| completed | 已处理 |
| cancelled | 已取消 |

### 告警级别
| 值 | 说明 |
|---|---|
| critical | 严重 |
| warning | 警告 |
| info | 提示 |
