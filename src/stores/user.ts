import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface UserInfo {
    id: string;
    name: string;
    avatar: string;
}

export const useUserStore = defineStore('user', () => {
    // State
    const token = ref<string | null>(uni.getStorageSync('userToken') || null);
    const userInfo = ref<UserInfo | null>(null);
    const pendingRoute = ref<string | null>(null);
    const showLoginModal = ref(false);

    // Getters
    const isLoggedIn = computed(() => !!token.value);

    // Actions
    function login(user: UserInfo, newToken: string) {
        userInfo.value = user;
        token.value = newToken;
        uni.setStorageSync('userToken', newToken);
        uni.setStorageSync('userInfo', JSON.stringify(user));
    }

    function logout() {
        userInfo.value = null;
        token.value = null;
        uni.removeStorageSync('userToken');
        uni.removeStorageSync('userInfo');
    }

    function openLoginModal(targetRoute?: string) {
        if (targetRoute) {
            pendingRoute.value = targetRoute;
        }
        showLoginModal.value = true;
    }

    function closeLoginModal() {
        showLoginModal.value = false;
    }

    function clearPendingRoute() {
        pendingRoute.value = null;
    }

    // 初始化时恢复用户信息
    function initFromStorage() {
        const storedToken = uni.getStorageSync('userToken');
        const storedUserInfo = uni.getStorageSync('userInfo');
        if (storedToken) {
            token.value = storedToken;
            if (storedUserInfo) {
                try {
                    userInfo.value = JSON.parse(storedUserInfo);
                } catch (e) {
                    console.error('Failed to parse stored user info');
                }
            }
        }
    }

    // 自动初始化
    initFromStorage();

    return {
        // State
        token,
        userInfo,
        pendingRoute,
        showLoginModal,
        // Getters
        isLoggedIn,
        // Actions
        login,
        logout,
        openLoginModal,
        closeLoginModal,
        clearPendingRoute,
        initFromStorage,
    };
});
