/**
 * 组件类型定义
 */

// StatusFilterChips 类型
export type FilterStatus = 'all' | 'online' | 'alarm' | 'offline';

// LocationPicker 类型
export interface Region {
    code: string;
    name: string;
    children?: Region[];
}

export interface SelectedLocation {
    province: Region | null;
    city: Region | null;
    district: Region | null;
}
