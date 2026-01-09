<template>
  <view v-if="userStore.showLoginModal" class="login-overlay" @click="handleOverlayClick">
    <view class="login-card" @click.stop>
      <!-- Close Button -->
      <view class="close-btn" @click="handleClose">
        <Icon name="close" />
      </view>

      <!-- Header -->
      <view class="login-header">
        <view class="logo-wrapper">
          <Icon name="solar_power" custom-class="logo-icon" />
        </view>
        <text class="login-title">登录账号</text>
        <text class="login-subtitle">登录后可查看站点详情和管理功能</text>
      </view>

      <!-- Form -->
      <view class="login-form">
        <!-- Username -->
        <view class="input-group">
          <view class="input-icon">
            <Icon name="person" />
          </view>
          <input
            class="form-input"
            type="text"
            placeholder="请输入用户名 / 手机号"
            v-model="username"
            @confirm="handleLogin"
          />
        </view>

        <!-- Password -->
        <view class="input-group">
          <view class="input-icon">
            <Icon name="lock" />
          </view>
          <input
            class="form-input"
            :type="showPassword ? 'text' : 'password'"
            placeholder="请输入密码"
            v-model="password"
            @confirm="handleLogin"
          />
          <view class="toggle-password" @click="showPassword = !showPassword">
            <Icon :name="showPassword ? 'visibility' : 'visibility_off'" />
          </view>
        </view>

        <!-- Login Button -->
        <view class="login-btn" :class="{ disabled: isLoading }" @click="handleLogin">
          <text v-if="!isLoading" class="login-btn-text">登 录</text>
          <text v-else class="login-btn-text">登录中...</text>
        </view>
      </view>

      <!-- Footer -->
      <view class="login-footer">
        <text class="footer-text">登录即表示同意 </text>
        <text class="link-text">服务协议</text>
        <text class="footer-text"> 和 </text>
        <text class="link-text">隐私政策</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useUserStore } from '@/stores/user';
import Icon from '@/components/Icon.vue';

const userStore = useUserStore();

const username = ref('');
const password = ref('');
const showPassword = ref(false);
const isLoading = ref(false);

const handleOverlayClick = () => {
  handleClose();
};

const handleClose = () => {
  userStore.closeLoginModal();
  userStore.clearPendingRoute();
  // Reset form
  username.value = '';
  password.value = '';
};

const handleLogin = async () => {
  if (!username.value.trim()) {
    uni.showToast({ title: '请输入用户名', icon: 'none' });
    return;
  }
  if (!password.value.trim()) {
    uni.showToast({ title: '请输入密码', icon: 'none' });
    return;
  }

  isLoading.value = true;

  try {
    // Mock 登录 - 模拟 API 调用延迟
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock 用户数据
    const mockUser = {
      id: 'user_001',
      name: username.value,
      avatar: '/static/avatar/default.png',
    };
    const mockToken = 'mock_token_' + Date.now();

    // 登录成功
    userStore.login(mockUser, mockToken);

    uni.showToast({ title: '登录成功', icon: 'success' });

    // 关闭弹窗
    userStore.closeLoginModal();

    // 跳转到之前想去的页面
    const pendingRoute = userStore.pendingRoute;
    if (pendingRoute) {
      userStore.clearPendingRoute();
      setTimeout(() => {
        uni.navigateTo({ url: pendingRoute });
      }, 300);
    }

    // Reset form
    username.value = '';
    password.value = '';
  } catch (error) {
    uni.showToast({ title: '登录失败，请重试', icon: 'none' });
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.login-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 48rpx;
}

.login-card {
  width: 100%;
  max-width: 640rpx;
  background: #ffffff;
  border-radius: 48rpx;
  padding: 64rpx 48rpx;
  position: relative;
  box-shadow: 0 32rpx 64rpx rgba(0, 0, 0, 0.15);
}

.close-btn {
  position: absolute;
  top: 32rpx;
  right: 32rpx;
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f1f5f9;
}

.close-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 40rpx;
  color: #64748b;
}

.login-header {
  text-align: center;
  margin-bottom: 48rpx;
}

.logo-wrapper {
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border-radius: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 32rpx;
  box-shadow: 0 8rpx 24rpx rgba(59, 130, 246, 0.3);
}

.logo-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 64rpx;
  color: #ffffff;
}

.login-title {
  display: block;
  font-size: 40rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12rpx;
}

.login-subtitle {
  display: block;
  font-size: 26rpx;
  color: #64748b;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.input-group {
  display: flex;
  align-items: center;
  background: #f8fafc;
  border: 2rpx solid #e2e8f0;
  border-radius: 24rpx;
  padding: 0 24rpx;
  height: 100rpx;
  transition: all 0.2s;
}

.input-group:focus-within {
  border-color: #3b82f6;
  background: #ffffff;
  box-shadow: 0 0 0 4rpx rgba(59, 130, 246, 0.1);
}

.input-icon {
  width: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.input-icon .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 40rpx;
  color: #94a3b8;
}

.form-input {
  flex: 1;
  height: 100%;
  font-size: 30rpx;
  color: #0f172a;
  padding: 0 16rpx;
}

.toggle-password {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toggle-password .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 40rpx;
  color: #94a3b8;
}

.login-btn {
  height: 100rpx;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 16rpx;
  box-shadow: 0 8rpx 24rpx rgba(59, 130, 246, 0.3);
  transition: all 0.2s;
}

.login-btn:active {
  transform: scale(0.98);
}

.login-btn.disabled {
  opacity: 0.7;
}

.login-btn .login-btn-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 4rpx;
}

.login-footer {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 40rpx;
}

.footer-text {
  font-size: 24rpx;
  color: #94a3b8;
}

.link-text {
  font-size: 24rpx;
  color: #3b82f6;
}

/* Material Icons */
.icon {
  font-family: 'Material Symbols Outlined';
}
</style>
