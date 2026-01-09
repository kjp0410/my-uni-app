import { useUserStore } from '@/stores/user';

// 需要登录的页面白名单
const authRequiredPages = [
    '/pages/station/overview',
    '/pages/station/analysis',
    '/pages/station/workorders',
    '/pages/station/alarms',
];

/**
 * 带鉴权的导航函数
 * 如果目标页面需要登录且用户未登录，则弹出登录弹窗
 */
export function navigateWithAuth(url: string): void {
    const userStore = useUserStore();

    // 检查是否需要鉴权
    const needAuth = authRequiredPages.some((path) => url.includes(path));

    if (needAuth && !userStore.isLoggedIn) {
        // 未登录：显示登录弹窗，记录目标路由
        userStore.openLoginModal(url);
        return;
    }

    // 已登录或不需要鉴权：正常跳转
    uni.navigateTo({ url });
}

/**
 * 检查当前是否已登录，未登录则显示提示
 */
export function requireAuth(action?: string): boolean {
    const userStore = useUserStore();

    if (!userStore.isLoggedIn) {
        uni.showToast({
            title: action ? `${action}请先登录` : '请先登录',
            icon: 'none',
            duration: 2000,
        });
        return false;
    }

    return true;
}
