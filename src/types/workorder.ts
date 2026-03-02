// Work Order Types

export type WorkOrderType = 'auto' | 'manual';
export type WorkOrderPriority = 'low' | 'medium' | 'high' | 'urgent';
export type WorkOrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';

export interface WorkOrder {
    id: string;                      // 工单ID，如 "WO-20260107-001"
    type: WorkOrderType;             // 来源类型
    alarmId?: string;                // 如果是自动工单，关联的告警ID
    stationId?: string;              // 站点ID
    stationName?: string;            // 站点名称
    title: string;                   // 工单标题
    description: string;             // 问题描述
    deviceId: string;                // 关联设备ID
    deviceName: string;              // 设备名称
    priority: WorkOrderPriority;     // 优先级
    status: WorkOrderStatus;         // 工单状态
    createdAt: string;               // 创建时间 (ISO 8601)
    confirmedAt?: string;            // 确认时间
    completedAt?: string;            // 完成时间
    confirmedBy?: string;            // 确认人
    completedBy?: string;            // 完成人
    completionNote?: string;         // 处理结果备注
    cancellationReason?: string;     // 取消原因
}

export interface CreateWorkOrderDTO {
    title: string;
    description: string;
    deviceId?: string;
    deviceName?: string;
    priority: WorkOrderPriority;
    alarmId?: string;
    type?: WorkOrderType;
    stationId?: string;
    stationName?: string;
}

// Priority display config
export const priorityConfig: Record<WorkOrderPriority, { label: string; color: string }> = {
    low: { label: '低', color: '#10b981' },
    medium: { label: '中', color: '#3b82f6' },
    high: { label: '高', color: '#f59e0b' },
    urgent: { label: '紧急', color: '#ef4444' }
};

// Status display config
export const statusConfig: Record<WorkOrderStatus, { label: string; color: string; bgColor: string }> = {
    pending: { label: '待确认', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.15)' },
    processing: { label: '处理中', color: '#2563eb', bgColor: 'rgba(59, 130, 246, 0.15)' },
    completed: { label: '已处理', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.15)' },
    cancelled: { label: '已取消', color: '#9ca3af', bgColor: 'rgba(156, 163, 175, 0.15)' }
};
