/**
 * UniApp 网络请求封装
 * 基于 uni.request 实现
 */

// 基础配置
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const TIMEOUT = 30000;

// 请求配置类型
interface RequestConfig {
    url: string;
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'OPTIONS' | 'HEAD' | 'TRACE' | 'CONNECT';
    data?: Record<string, any>;
    header?: Record<string, string>;
    timeout?: number;
    showLoading?: boolean;
    loadingText?: string;
}

// 响应数据类型
interface ResponseData<T = any> {
    code: number;
    data: T;
    message: string;
}

// 请求拦截器
function requestInterceptor(config: RequestConfig): RequestConfig {
    // 添加默认 header
    const header: Record<string, string> = {
        'Content-Type': 'application/json',
        ...config.header,
    };

    // 从本地存储获取 token
    const token = uni.getStorageSync('token');
    if (token) {
        header['Authorization'] = `Bearer ${token}`;
    }

    return {
        ...config,
        header,
    };
}

// 响应拦截器
function responseInterceptor<T>(response: UniApp.RequestSuccessCallbackResult): ResponseData<T> {
    const { statusCode, data } = response;

    if (statusCode >= 200 && statusCode < 300) {
        return data as ResponseData<T>;
    }

    // 处理 HTTP 错误状态码
    if (statusCode === 401) {
        // Token 过期，跳转登录
        uni.removeStorageSync('token');
        uni.reLaunch({ url: '/pages/login/login' });
        throw new Error('登录已过期，请重新登录');
    }

    if (statusCode === 403) {
        throw new Error('没有权限访问');
    }

    if (statusCode === 404) {
        throw new Error('请求的资源不存在');
    }

    if (statusCode >= 500) {
        throw new Error('服务器错误，请稍后重试');
    }

    throw new Error(`请求失败: ${statusCode}`);
}

// 核心请求方法
export function request<T = any>(config: RequestConfig): Promise<ResponseData<T>> {
    return new Promise((resolve, reject) => {
        // 应用请求拦截器
        const finalConfig = requestInterceptor(config);

        // 显示 loading
        if (finalConfig.showLoading !== false) {
            uni.showLoading({
                title: finalConfig.loadingText || '加载中...',
                mask: true,
            });
        }

        uni.request({
            url: BASE_URL + finalConfig.url,
            method: finalConfig.method || 'GET',
            data: finalConfig.data,
            header: finalConfig.header,
            timeout: finalConfig.timeout || TIMEOUT,
            success: (res) => {
                try {
                    const data = responseInterceptor<T>(res);
                    resolve(data);
                } catch (error) {
                    reject(error);
                }
            },
            fail: (err) => {
                // 网络错误
                if (err.errMsg?.includes('timeout')) {
                    reject(new Error('请求超时，请检查网络'));
                } else if (err.errMsg?.includes('fail')) {
                    reject(new Error('网络连接失败，请检查网络'));
                } else {
                    reject(new Error(err.errMsg || '请求失败'));
                }
            },
            complete: () => {
                if (finalConfig.showLoading !== false) {
                    uni.hideLoading();
                }
            },
        });
    });
}

// 快捷方法
export const http = {
    get<T = any>(url: string, data?: Record<string, any>, config?: Partial<RequestConfig>) {
        return request<T>({ url, method: 'GET', data, ...config });
    },

    post<T = any>(url: string, data?: Record<string, any>, config?: Partial<RequestConfig>) {
        return request<T>({ url, method: 'POST', data, ...config });
    },

    put<T = any>(url: string, data?: Record<string, any>, config?: Partial<RequestConfig>) {
        return request<T>({ url, method: 'PUT', data, ...config });
    },

    delete<T = any>(url: string, data?: Record<string, any>, config?: Partial<RequestConfig>) {
        return request<T>({ url, method: 'DELETE', data, ...config });
    },
};

export default http;
