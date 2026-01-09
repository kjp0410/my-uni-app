// Work Order Composable
import { ref, computed } from 'vue';
import type { WorkOrder, CreateWorkOrderDTO, WorkOrderStatus, WorkOrderPriority } from '@/types/workorder';

// Generate unique work order ID
const generateId = (): string => {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const seq = String(Math.floor(Math.random() * 999) + 1).padStart(3, '0');
    return `WO-${dateStr}-${seq}`;
};

// Mock data
const mockWorkOrders = ref<WorkOrder[]>([
    {
        id: 'WO-20260107-001',
        stationId: '1',
        stationName: '上海张江光储充示范站',
        type: 'auto',
        alarmId: 'ALM-2024-0042',
        title: '电池簇温度过高告警',
        description: '检测到#3电池簇温度超过安全阈值，系统限制充放电功率。',
        deviceId: 'ESS-003',
        deviceName: '储能PCS #3',
        priority: 'high',
        status: 'pending',
        createdAt: '2026-01-07T10:42:35+08:00'
    },
    {
        id: 'WO-20260107-002',
        stationId: '1',
        stationName: '上海张江光储充示范站',
        type: 'auto',
        alarmId: 'ALM-2024-0041',
        title: '电网电压异常波动',
        description: 'A相电压波动超过10%，逆变器进入保护模式。',
        deviceId: 'PV-INV-03',
        deviceName: 'PV逆变器 #3',
        priority: 'medium',
        status: 'processing',
        createdAt: '2026-01-07T09:15:20+08:00',
        confirmedAt: '2026-01-07T09:30:00+08:00',
        confirmedBy: '张工'
    },
    {
        id: 'WO-20260106-003',
        stationId: '1',
        stationName: '上海张江光储充示范站',
        type: 'manual',
        title: '充电桩定期维护',
        description: '对05号充电桩进行季度例行维护检查。',
        deviceId: 'EVSE-05',
        deviceName: '充电桩 #05',
        priority: 'low',
        status: 'completed',
        createdAt: '2026-01-06T14:00:00+08:00',
        confirmedAt: '2026-01-06T14:30:00+08:00',
        completedAt: '2026-01-06T16:45:00+08:00',
        confirmedBy: '李工',
        completedBy: '李工',
        completionNote: '更换了充电枪头，清洁了散热风扇，测试正常。'
    },
    {
        id: 'WO-20260105-004',
        stationId: '1',
        stationName: '上海张江光储充示范站',
        type: 'manual',
        title: '逆变器异常噪音排查',
        description: '用户反馈1号逆变器运行时有异常噪音，需现场检查。',
        deviceId: 'PV-INV-01',
        deviceName: 'PV逆变器 #1',
        priority: 'medium',
        status: 'pending',
        createdAt: '2026-01-05T16:20:00+08:00'
    },
    {
        id: 'WO-20260108-005',
        stationId: '2',
        stationName: '北京望京光储电站',
        type: 'auto',
        title: '变压器温度过高',
        description: '变压器T-2油温过高，请立即检查冷却系统。',
        deviceId: 'TR-002',
        deviceName: '主变压器 #2',
        priority: 'urgent',
        status: 'pending',
        createdAt: '2026-01-08T08:30:00+08:00'
    },
    {
        id: 'WO-20260108-006',
        stationId: '2',
        stationName: '北京望京光储电站',
        type: 'manual',
        title: '光伏板清洗',
        description: '西侧光伏阵列积灰严重，影响发电效率。',
        deviceId: 'PV-Arr-W',
        deviceName: '西侧光伏阵列',
        priority: 'low',
        status: 'pending',
        createdAt: '2026-01-08T10:00:00+08:00'
    }
]);

// Global state
const workOrders = ref<WorkOrder[]>([...mockWorkOrders.value]);

export function useWorkOrder() {
    // Shared state is now accessed directly

    // Statistics
    const stats = computed(() => ({
        total: workOrders.value.length,
        pending: workOrders.value.filter(w => w.status === 'pending').length,
        processing: workOrders.value.filter(w => w.status === 'processing').length,
        completed: workOrders.value.filter(w => w.status === 'completed').length
    }));

    // Create work order
    const createWorkOrder = (dto: CreateWorkOrderDTO): WorkOrder => {
        const newOrder: WorkOrder = {
            id: generateId(),
            type: dto.type || 'manual',
            alarmId: dto.alarmId,
            stationId: dto.stationId,
            stationName: dto.stationName,
            title: dto.title,
            description: dto.description,
            deviceId: dto.deviceId || 'UNKNOWN',
            deviceName: dto.deviceName || '未指定设备',
            priority: dto.priority,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        workOrders.value.unshift(newOrder);
        return newOrder;
    };

    // Create auto work order from alarm
    const createFromAlarm = (alarm: { id: string; title: string; description: string; source: string }): WorkOrder => {
        return createWorkOrder({
            type: 'auto',
            alarmId: alarm.id,
            title: alarm.title,
            description: alarm.description,
            deviceName: alarm.source,
            priority: 'high'
        });
    };

    // Confirm work order (pending -> processing)
    const confirmWorkOrder = (id: string, confirmedBy: string = '当前用户'): boolean => {
        const order = workOrders.value.find(w => w.id === id);
        if (order && order.status === 'pending') {
            order.status = 'processing';
            order.confirmedAt = new Date().toISOString();
            order.confirmedBy = confirmedBy;
            return true;
        }
        return false;
    };

    // Complete work order (processing -> completed)
    const completeWorkOrder = (id: string, note: string = '', completedBy: string = '当前用户'): boolean => {
        const order = workOrders.value.find(w => w.id === id);
        if (order && order.status === 'processing') {
            order.status = 'completed';
            order.completedAt = new Date().toISOString();
            order.completedBy = completedBy;
            order.completionNote = note;
            return true;
        }
        return false;
    };

    // Delete work order (pending -> cancelled)
    const deleteWorkOrder = (id: string, reason: string): boolean => {
        const order = workOrders.value.find(w => w.id === id);
        if (order && order.status === 'pending') {
            order.status = 'cancelled';
            order.cancellationReason = reason;
            return true;
        }
        return false;
    };

    // Get filtered list
    const getByStatus = (status?: WorkOrderStatus): WorkOrder[] => {
        if (!status) return workOrders.value;
        return workOrders.value.filter(w => w.status === status);
    };

    // Get single order
    const getById = (id: string): WorkOrder | undefined => {
        return workOrders.value.find(w => w.id === id);
    };

    return {
        workOrders,
        stats,
        createWorkOrder,
        createFromAlarm,
        confirmWorkOrder,
        completeWorkOrder,
        deleteWorkOrder,
        getByStatus,
        getById
    };
}
