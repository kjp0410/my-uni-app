<template>
  <view class="me-page">
    <!-- 背景装饰 Blobs -->
    <view class="blob blob-blue"></view>
    <view class="blob blob-purple"></view>
    <view class="blob blob-teal"></view>

    <!-- Scrollable Content -->
    <scroll-view class="content" scroll-y :show-scrollbar="false">
      <view class="container">
        <!-- Header -->
        <view class="header-bar" :style="{ paddingTop: safeAreaTop + 'px' }">
          <text class="header-title">个人中心</text>
        </view>

        <!-- Unauthenticated View -->
        <view v-if="!userStore.isLoggedIn" class="unauth-view">
          <view class="unauth-card">
            <view class="unauth-icon-wrapper">
              <Icon name="account_circle" />
            </view>
            <text class="unauth-title">欢迎来到光储充管理系统</text>
            <text class="unauth-desc">登录后可查看站点详情、接收实时告警和管理工单</text>
            <view class="login-btn-large" @click="handleLogin">
              <text>立即登录</text>
            </view>
          </view>
        </view>

        <!-- Authenticated View -->
        <view v-else>
          <!-- Profile Info -->
          <view class="profile-section">
            <view class="avatar-wrapper">
              <image
                class="avatar"
                :src="userStore.userInfo?.avatar || '/static/avatar/default.png'"
                mode="aspectFill"
              />
              <view class="edit-avatar-btn" @click="showProfileModal = true">
                <Icon name="edit" />
              </view>
            </view>
            <view class="profile-info">
              <text class="profile-name">{{ userStore.userInfo?.name || '用户' }}</text>
              <view class="profile-meta">
                <text class="role-badge">站点管理员</text>
                <text class="profile-id">ID: {{ userStore.userInfo?.id || '--' }}</text>
              </view>
            </view>
          </view>

          <!-- Menu Groups -->
          <view class="menu-groups">
            <!-- Account -->
            <view class="menu-group">
              <text class="group-title">账户与偏好</text>
              <view class="menu-card">
                <view class="menu-item" @click="showProfileModal = true">
                  <view class="menu-icon-wrapper primary">
                    <Icon name="person" />
                  </view>
                  <text class="menu-label">个人资料</text>
                  <Icon name="chevron_right" custom-class="chevron" />
                </view>
                <view class="menu-item" @click="showNotificationModal = true">
                  <view class="menu-icon-wrapper primary">
                    <Icon name="notifications" />
                  </view>
                  <text class="menu-label">通知设置</text>
                  <view class="menu-value">
                    <text>已开启</text>
                    <Icon name="chevron_right" custom-class="chevron" />
                  </view>
                </view>
              </view>
            </view>

            <!-- Messages -->
            <view class="menu-group">
              <text class="group-title">消息中心</text>
              <view class="menu-card">
                <view class="menu-item" @click="showMessageModal = true">
                  <view class="menu-icon-wrapper primary badge-wrapper">
                    <Icon name="mail" />
                    <view class="badge-dot"></view>
                  </view>
                  <text class="menu-label">我的消息</text>
                  <view class="menu-value">
                    <view class="badge-count">3</view>
                    <Icon name="chevron_right" custom-class="chevron" />
                  </view>
                </view>
                <view class="menu-item" @click="showAnnouncementModal = true">
                  <view class="menu-icon-wrapper primary">
                    <Icon name="campaign" />
                  </view>
                  <text class="menu-label">系统公告</text>
                  <Icon name="chevron_right" custom-class="chevron" />
                </view>
              </view>
            </view>

            <!-- Support -->
            <view class="menu-group">
              <text class="group-title">服务支持</text>
              <view class="menu-card">
                <view class="menu-item" @click="showHelpModal = true">
                  <view class="menu-icon-wrapper primary">
                    <Icon name="help_center" />
                  </view>
                  <text class="menu-label">帮助与文档</text>
                  <Icon name="chevron_right" custom-class="chevron" />
                </view>
                <view class="menu-item" @click="showFeedbackModal = true">
                  <view class="menu-icon-wrapper primary">
                    <Icon name="feedback" />
                  </view>
                  <text class="menu-label">意见反馈</text>
                  <Icon name="chevron_right" custom-class="chevron" />
                </view>
              </view>
            </view>

            <!-- Footer Actions -->
            <view class="footer-actions">
              <view class="logout-btn" @click="showLogoutConfirm = true">
                <Icon name="logout" />
                <text>退出登录</text>
              </view>
              <text class="version-text">版本 2.1.0 (Build 445)</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- Modals -->
    <!-- Profile Modal -->
    <view v-if="showProfileModal" class="modal-overlay" @click="showProfileModal = false">
      <view class="modal-sheet" @click.stop>
        <view class="sheet-handle" @click="showProfileModal = false">
          <view class="handle-bar"></view>
        </view>
        <view class="sheet-header">
          <text class="sheet-title">个人资料</text>
          <view class="close-btn" @click="showProfileModal = false">
            <Icon name="close" />
          </view>
        </view>
        <scroll-view class="sheet-content" scroll-y :show-scrollbar="false">
          <view class="profile-edit-avatar">
            <image
              class="edit-avatar-img"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAklQc8CdzvghVAAELukFSU0oMNAYiV28V45zHN2oAM3SQtnHZq0_gozxWEBp3PK-FSfTvmVtefU6zzE4Pa4gIUKD7iEIIa-NN2UxHep1Tp_FE6WF-8BIIiTF04tKe9WPpDbYxBV99Umq6rYmXySaUipXM045B4_YPdFahsn66zjYv_vVMbfORgGUj0Ui1_6p42lAALb71f3mqr1Ezjofza2MUPITSf5PstRfKsHv0D3gC4U7LQvkYBU4UQ6JBRPABtQLn_IdDcy3M"
              mode="aspectFill"
            />
            <text class="change-avatar-btn" @click="showToast('头像更换功能开发中', 'info')">更换头像</text>
          </view>
          <view class="form-group">
            <text class="form-label">姓名</text>
            <input class="form-input" type="text" value="陈亚历" />
          </view>
          <view class="form-group">
            <text class="form-label">手机号</text>
            <input class="form-input" type="tel" value="138****8888" />
          </view>
          <view class="form-group">
            <text class="form-label">邮箱</text>
            <input class="form-input" type="text" value="chen.yali@example.com" />
          </view>
          <view class="form-group">
            <text class="form-label">职位</text>
            <input class="form-input disabled" type="text" value="站点管理员" disabled />
          </view>
        </scroll-view>
        <view class="sheet-footer">
          <view class="primary-btn" @click="handleSaveProfile">保存修改</view>
        </view>
      </view>
    </view>

    <!-- Notification Modal -->
    <view v-if="showNotificationModal" class="modal-overlay" @click="showNotificationModal = false">
      <view class="modal-sheet" @click.stop>
        <view class="sheet-handle" @click="showNotificationModal = false">
          <view class="handle-bar"></view>
        </view>
        <view class="sheet-header">
          <text class="sheet-title">通知设置</text>
          <view class="close-btn" @click="showNotificationModal = false">
            <Icon name="close" />
          </view>
        </view>
        <scroll-view class="sheet-content" scroll-y :show-scrollbar="false">
          <view class="toggle-item">
            <view class="toggle-info">
              <text class="toggle-title">告警通知</text>
              <text class="toggle-desc">设备告警实时推送</text>
            </view>
            <switch :checked="notifyAlarm" @change="(e: any) => notifyAlarm = e.detail.value" color="#0f7ae6" />
          </view>
          <view class="toggle-item">
            <view class="toggle-info">
              <text class="toggle-title">维护提醒</text>
              <text class="toggle-desc">定期维护计划提醒</text>
            </view>
            <switch :checked="notifyMaintenance" @change="(e: any) => notifyMaintenance = e.detail.value" color="#0f7ae6" />
          </view>
          <view class="toggle-item">
            <view class="toggle-info">
              <text class="toggle-title">系统消息</text>
              <text class="toggle-desc">系统更新与公告</text>
            </view>
            <switch :checked="notifySystem" @change="(e: any) => notifySystem = e.detail.value" color="#0f7ae6" />
          </view>
          <view class="toggle-item">
            <view class="toggle-info">
              <text class="toggle-title">邮件通知</text>
              <text class="toggle-desc">重要信息发送至邮箱</text>
            </view>
            <switch :checked="notifyEmail" @change="(e: any) => notifyEmail = e.detail.value" color="#0f7ae6" />
          </view>
        </scroll-view>
      </view>
    </view>

    <!-- Message Modal -->
    <view v-if="showMessageModal" class="modal-overlay" @click="showMessageModal = false">
      <view class="modal-sheet" @click.stop>
        <view class="sheet-handle" @click="showMessageModal = false">
          <view class="handle-bar"></view>
        </view>
        <view class="sheet-header">
          <text class="sheet-title">我的消息</text>
          <view class="close-btn" @click="showMessageModal = false">
            <Icon name="close" />
          </view>
        </view>
        <scroll-view class="sheet-content" scroll-y :show-scrollbar="false">
          <view 
            v-for="alarm in alarms" 
            :key="alarm.id"
            class="message-item"
            :class="{ 'critical': alarm.level === 'critical', 'warning': alarm.level === 'warning' }"
          >
            <view class="msg-icon" :class="alarm.level">
              <Icon :name="alarm.level === 'info' ? 'info' : 'warning'" />
            </view>
            <view class="msg-content">
              <view class="msg-header">
                <text class="msg-title" :class="alarm.level">设备告警</text>
                <text class="msg-time">{{ alarm.time }}</text>
              </view>
              <text class="msg-text">{{ alarm.device }} ({{ alarm.code }}): {{ alarm.message }}</text>
            </view>
            <view class="unread-dot" v-if="alarm.status === 'pending' || alarm.status === 'processing'"></view>
          </view>
          <view class="message-item">
            <view class="msg-icon info">
              <Icon name="info" />
            </view>
            <view class="msg-content">
              <view class="msg-header">
                <text class="msg-title">系统维护通知</text>
                <text class="msg-time">2小时前</text>
              </view>
              <text class="msg-text">系统将于今晚 02:00 进行例行维护，预计时长 30 分钟。</text>
            </view>
          </view>
          <view class="message-item">
            <view class="msg-icon success">
              <Icon name="check_circle" />
            </view>
            <view class="msg-content">
              <view class="msg-header">
                <text class="msg-title">工单已完成</text>
                <text class="msg-time">昨天</text>
              </view>
              <text class="msg-text">您提交的关于充电桩 #04 的维修工单已处理完毕。</text>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>
    <!-- Announcement Modal -->
    <view v-if="showAnnouncementModal" class="modal-overlay" @click="showAnnouncementModal = false">
      <view class="modal-sheet" @click.stop>
        <view class="sheet-handle" @click="showAnnouncementModal = false">
          <view class="handle-bar"></view>
        </view>
        <view class="sheet-header">
          <text class="sheet-title">系统公告</text>
          <view class="close-btn" @click="showAnnouncementModal = false">
            <Icon name="close" />
          </view>
        </view>
        <scroll-view class="sheet-content" scroll-y :show-scrollbar="false">
          <view class="announcement-list">
            <view v-for="item in announcements" :key="item.id" class="announcement-item">
              <view class="ann-header">
                <text class="ann-title">{{ item.title }}</text>
                <text class="ann-date">{{ item.date }}</text>
              </view>
              <text class="ann-content">{{ item.content }}</text>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <!-- Help Modal -->
    <view v-if="showHelpModal" class="modal-overlay" @click="showHelpModal = false">
      <view class="modal-sheet" @click.stop>
        <view class="sheet-handle" @click="showHelpModal = false">
          <view class="handle-bar"></view>
        </view>
        <view class="sheet-header">
          <text class="sheet-title">帮助与文档</text>
          <view class="close-btn" @click="showHelpModal = false">
            <Icon name="close" />
          </view>
        </view>
        <scroll-view class="sheet-content" scroll-y :show-scrollbar="false">
           <view class="faq-list">
             <view 
               v-for="item in faqs" 
               :key="item.id" 
               class="faq-item" 
               :class="{ expanded: item.expanded }"
               @click="toggleFaq(item.id)"
             >
               <view class="faq-question">
                 <text class="faq-q-text">{{ item.question }}</text>
                 <Icon name="expand_more" custom-class="faq-icon" />
               </view>
               <view class="faq-answer" v-if="item.expanded">
                 <text>{{ item.answer }}</text>
               </view>
             </view>
           </view>
        </scroll-view>
      </view>
    </view>

    <!-- Feedback Modal -->
    <view v-if="showFeedbackModal" class="modal-overlay" @click="showFeedbackModal = false">
      <view class="modal-sheet" @click.stop>
        <view class="sheet-handle" @click="showFeedbackModal = false">
          <view class="handle-bar"></view>
        </view>
        <view class="sheet-header">
          <text class="sheet-title">意见反馈</text>
          <view class="close-btn" @click="showFeedbackModal = false">
            <Icon name="close" />
          </view>
        </view>
        <scroll-view class="sheet-content" scroll-y :show-scrollbar="false">
          <view class="form-group">
            <text class="form-label">反馈类型</text>
            <view class="feedback-types">
              <view 
                class="type-chip" 
                :class="{ active: feedbackType === 'bug' }"
                @click="feedbackType = 'bug'"
              >功能故障</view>
              <view 
                class="type-chip" 
                :class="{ active: feedbackType === 'feature' }"
                @click="feedbackType = 'feature'"
              >产品建议</view>
              <view 
                class="type-chip" 
                :class="{ active: feedbackType === 'other' }"
                @click="feedbackType = 'other'"
              >其他</view>
            </view>
          </view>
          <view class="form-group">
            <text class="form-label">反馈详情</text>
            <textarea 
              class="form-textarea" 
              placeholder="请描述您遇到的问题或建议..." 
              v-model="feedbackContent"
              maxlength="500"
            ></textarea>
          </view>
          <view class="form-group">
            <text class="form-label">联系方式 (选填)</text>
            <input 
              class="form-input" 
              type="text" 
              placeholder="手机号或邮箱，方便我们联系您" 
              v-model="feedbackContact"
            />
          </view>
        </scroll-view>
        <view class="sheet-footer">
          <view class="primary-btn" @click="submitFeedback">
            <text v-if="!isSubmitting">提交反馈</text>
            <text v-else>提交中...</text>
          </view>
        </view>
      </view>
    </view>


    <!-- Logout Confirm -->
    <view v-if="showLogoutConfirm" class="modal-overlay center" @click="showLogoutConfirm = false">
      <view class="confirm-modal" @click.stop>
        <view class="confirm-icon">
          <Icon name="logout" />
        </view>
        <text class="confirm-title">确认退出</text>
        <text class="confirm-text">确定要退出当前账号吗？</text>
        <view class="confirm-actions">
          <view class="confirm-btn cancel" @click="showLogoutConfirm = false">取消</view>
          <view class="confirm-btn danger" @click="handleLogout">退出</view>
        </view>
      </view>
    </view>

    <!-- Toast -->
    <view v-if="toast" class="toast" :class="toast.type">
      <Icon :name="toast.type === 'success' ? 'check_circle' : 'info'" custom-class="toast-icon" />
      <text class="toast-text">{{ toast.message }}</text>
    </view>
    
    <!-- Login Modal -->
    <LoginModal />
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useUserStore } from '@/stores/user';
import LoginModal from '@/components/LoginModal.vue';
import Icon from '@/components/Icon.vue';
import { alarms } from '@/mockData';

const userStore = useUserStore();

// 安全区域高度（状态栏 + 胶囊按钮）
const statusBarHeight = ref(0);
const safeAreaTop = computed(() => statusBarHeight.value + 48); // 额外增加48px给胶囊按钮

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync();
  statusBarHeight.value = sysInfo.statusBarHeight || 20;
});

// Modal states
const showProfileModal = ref(false);
const showNotificationModal = ref(false);
const showMessageModal = ref(false);
const showAnnouncementModal = ref(false);
const showHelpModal = ref(false);
const showFeedbackModal = ref(false);
const showLogoutConfirm = ref(false);

// Notification settings
const notifyAlarm = ref(true);
const notifyMaintenance = ref(true);
const notifySystem = ref(false);
const notifyEmail = ref(false);

// Toast
const toast = ref<{ message: string; type: 'success' | 'info' } | null>(null);

const showToast = (message: string, type: 'success' | 'info' = 'success') => {
  toast.value = { message, type };
  setTimeout(() => {
    toast.value = null;
  }, 2000);
};

const handleLogin = () => {
  userStore.openLoginModal();
};

const handleSaveProfile = () => {
  showToast('个人资料已保存');
  showProfileModal.value = false;
};

const handleLogout = () => {
  showLogoutConfirm.value = false;
  userStore.logout();
  showToast('已退出登录', 'info');
  // 无需跳转，页面状态会自动切换
};

// --- Mock Data & Logic for New Modals ---

// Announcements
const announcements = ref([
  { id: 1, title: '系统升级通知 v2.1.0', date: '2024-05-20', content: '本次更新包含全新的UI设计，优化了移动端体验，并新增了暗黑模式支持。' },
  { id: 2, title: '关于夏季高温设备维护的建议', date: '2024-05-15', content: '近期气温升高，建议各位站长加强对储能柜散热系统的检查，确保空调运行正常。' },
  { id: 3, title: '新增"收益分析"报表功能', date: '2024-05-01', content: '在报表中心现在可以导出详细的月度收益分析报告了，支持PDF和Excel格式。' }
]);

// FAQ
const faqs = ref([
  { id: 1, question: '如何绑定新站点？', answer: '请联系您的客户经理获取站点序列号，然后在"首页"点击顶部的"+"号进行添加。', expanded: false },
  { id: 2, question: '告警信息如何处理？', answer: '收到告警后，请点击告警消息查看详情。一般故障可尝试远程复位，严重故障请联系运维人员上门。', expanded: false },
  { id: 3, question: '数据更新频率是多少？', answer: '实时功率数据每5分钟刷新一次，统计报表数据每天凌晨0点更新。', expanded: false }
]);

const toggleFaq = (id: number) => {
  const item = faqs.value.find(f => f.id === id);
  if (item) item.expanded = !item.expanded;
};

// Feedback
const feedbackType = ref('bug');
const feedbackContent = ref('');
const feedbackContact = ref('');
const isSubmitting = ref(false);

const submitFeedback = () => {
  if (!feedbackContent.value.trim()) {
    showToast('请输入反馈内容', 'info');
    return;
  }
  isSubmitting.value = true;
  // Simulate API call
  setTimeout(() => {
    isSubmitting.value = false;
    showToast('感谢您的反馈！');
    showFeedbackModal.value = false;
    // Reset form
    feedbackContent.value = '';
    feedbackContact.value = '';
    feedbackType.value = 'bug';
  }, 1500);
};
</script>

<style scoped>
.me-page {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background: #f8fafc;
}

/* Blobs */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.4;
  z-index: 0;
}

.blob-blue {
  width: 240rpx;
  height: 240rpx;
  background: #60a5fa;
  top: -40rpx;
  left: -40rpx;
}

.blob-purple {
  width: 160rpx;
  height: 160rpx;
  background: #a78bfa;
  top: 33%;
  right: -40rpx;
}

.blob-teal {
  width: 128rpx;
  height: 128rpx;
  background: #5eead4;
  bottom: 320rpx;
  left: 50%;
}

.content {
  height: 100vh;
  position: relative;
  z-index: 10;
  padding-bottom: env(safe-area-inset-bottom);
}

.container {
  max-width: 800rpx;
  margin: 0 auto;
  padding-bottom: 224rpx;
}

/* Header */
.header-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.header-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
}

/* Profile Section */
.profile-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 48rpx 32rpx;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.5), transparent);
}

.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
  border: 4rpx solid rgba(255, 255, 255, 0.8);
}

.edit-avatar-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 48rpx;
  height: 48rpx;
  background: #0f7ae6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4rpx solid #fff;
  box-shadow: 0 4rpx 12rpx rgba(15, 122, 230, 0.3);
}

.edit-avatar-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 28rpx;
  color: #fff;
}

.profile-info {
  margin-top: 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.profile-name {
  font-size: 42rpx;
  font-weight: 700;
  color: #0f172a;
}

.profile-meta {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-top: 8rpx;
}

.role-badge {
  padding: 4rpx 16rpx;
  border-radius: 100rpx;
  font-size: 20rpx;
  font-weight: 500;
  background: rgba(15, 122, 230, 0.1);
  color: #0f7ae6;
  border: 1px solid rgba(15, 122, 230, 0.2);
}

.profile-id {
  font-size: 24rpx;
  color: #64748b;
}

/* Menu Groups */
.menu-groups {
  display: flex;
  flex-direction: column;
  gap: 40rpx;
  padding: 0 32rpx;
  margin-top: 16rpx;
}

.menu-group {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.group-title {
  padding: 0 16rpx;
  font-size: 24rpx;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 2rpx;
}

.menu-card {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  border-radius: 32rpx;
  border: 1px solid rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 32rpx;
  padding: 32rpx;
  border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon-wrapper {
  width: 80rpx;
  height: 80rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.menu-icon-wrapper.primary {
  background: rgba(15, 122, 230, 0.1);
}

.menu-icon-wrapper .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
  color: #0f7ae6;
}

.badge-wrapper {
  position: relative;
}

.badge-dot {
  position: absolute;
  top: -4rpx;
  right: -4rpx;
  width: 24rpx;
  height: 24rpx;
  background: #ef4444;
  border-radius: 50%;
  border: 4rpx solid #fff;
}

.menu-label {
  flex: 1;
  font-size: 32rpx;
  font-weight: 500;
  color: #0f172a;
}

.menu-value {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.menu-value text:first-child {
  font-size: 28rpx;
  color: #64748b;
}

.badge-count {
  background: #ef4444;
  color: #fff;
  font-size: 24rpx;
  font-weight: 700;
  padding: 4rpx 16rpx;
  border-radius: 100rpx;
}

.chevron {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
  color: #94a3b8;
}

/* Footer Actions */
.footer-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32rpx;
  margin-top: 16rpx;
  margin-bottom: 48rpx;
}

.logout-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  padding: 28rpx;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 32rpx;
  color: #ef4444;
  font-size: 32rpx;
  font-weight: 700;
}

.logout-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
}

.version-text {
  font-size: 24rpx;
  color: #94a3b8;
}

/* Modal Overlay */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8rpx);
  z-index: 100;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.modal-overlay.center {
  align-items: center;
}

/* Modal Sheet */
.modal-sheet {
  width: 100%;
  max-height: 85%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(24px);
  border-radius: 48rpx 48rpx 0 0;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.sheet-handle {
  display: flex;
  justify-content: center;
  padding: 24rpx 0 8rpx;
}

.handle-bar {
  width: 96rpx;
  height: 12rpx;
  background: #cbd5e1;
  border-radius: 100rpx;
}

.sheet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.sheet-title {
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
}

.close-btn {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.close-btn .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
  color: #64748b;
}

.sheet-content {
  max-height: 65vh;
  padding: 32rpx;
  padding-bottom: calc(64rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
}

.sheet-footer {
  padding: 32rpx;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  background: rgba(255, 255, 255, 0.3);
}

.primary-btn {
  width: 100%;
  padding: 24rpx;
  background: #0f7ae6;
  color: #fff;
  font-size: 28rpx;
  font-weight: 700;
  text-align: center;
  border-radius: 32rpx;
  box-shadow: 0 8rpx 24rpx rgba(15, 122, 230, 0.2);
}

/* Profile Edit Avatar */
.profile-edit-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32rpx 0;
}

.edit-avatar-img {
  width: 192rpx;
  height: 192rpx;
  border-radius: 50%;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
  border: 8rpx solid rgba(255, 255, 255, 0.8);
}

.change-avatar-btn {
  margin-top: 16rpx;
  font-size: 28rpx;
  color: #0f7ae6;
  font-weight: 500;
}

/* Form Group */
.form-group {
  margin-bottom: 24rpx;
}

.form-label {
  display: block;
  font-size: 24rpx;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  margin-bottom: 12rpx;
}

.form-input {
  width: 100%;
  padding: 24rpx;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 24rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.form-input.disabled {
  background: rgba(255, 255, 255, 0.3);
  color: #94a3b8;
}

/* Toggle Item */
.toggle-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 32rpx;
  margin-bottom: 24rpx;
}

.toggle-info {
  display: flex;
  flex-direction: column;
}

.toggle-title {
  font-size: 32rpx;
  font-weight: 500;
  color: #0f172a;
}

.toggle-desc {
  font-size: 24rpx;
  color: #64748b;
  margin-top: 4rpx;
}

/* Message Item */
.message-item {
  position: relative;
  display: flex;
  gap: 32rpx;
  padding: 32rpx;
  border-radius: 32rpx;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  margin-bottom: 24rpx;
  box-sizing: border-box;
  width: 100%;
}

.message-item.critical {
  background: rgba(239, 68, 68, 0.08);
  border-color: rgba(239, 68, 68, 0.15);
}

.message-item.warning {
  background: rgba(245, 158, 11, 0.08);
  border-color: rgba(245, 158, 11, 0.15);
}

.msg-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.msg-icon.critical {
  background: rgba(239, 68, 68, 0.15);
}

.msg-icon.critical .icon {
  color: #ef4444;
}

.msg-icon.warning {
  background: rgba(245, 158, 11, 0.15);
}

.msg-icon.warning .icon {
  color: #f59e0b;
}

.msg-icon.info {
  background: rgba(59, 130, 246, 0.15);
}

.msg-icon.info .icon {
  color: #2563eb;
}

.msg-icon.success {
  background: rgba(16, 185, 129, 0.15);
}

.msg-icon.success .icon {
  color: #10b981;
}

.msg-icon .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
}

.msg-icon .icon.filled {
  font-variation-settings: 'FILL' 1;
}

.msg-content {
  flex: 1;
  min-width: 0;
}

.msg-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8rpx;
}

.msg-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #0f172a;
}

.msg-title.critical {
  color: #ef4444;
}

.msg-title.warning {
  color: #f59e0b;
}

.msg-time {
  font-size: 24rpx;
  color: #94a3b8;
}

.msg-text {
  font-size: 28rpx;
  color: #475569;
  line-height: 1.5;
}

.unread-dot {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 16rpx;
  height: 16rpx;
  background: #ef4444;
  border-radius: 50%;
}

/* Confirm Modal */
.confirm-modal {
  width: 560rpx;
  background: #fff;
  border-radius: 32rpx;
  overflow: hidden;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.confirm-icon {
  width: 112rpx;
  height: 112rpx;
  margin: 40rpx auto 24rpx;
  background: rgba(239, 68, 68, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.confirm-icon .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 60rpx;
  color: #ef4444;
}

.confirm-title {
  display: block;
  text-align: center;
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8rpx;
}

.confirm-text {
  display: block;
  text-align: center;
  font-size: 28rpx;
  color: #64748b;
  padding-bottom: 40rpx;
}

.confirm-actions {
  display: flex;
  border-top: 1px solid #e2e8f0;
}

.confirm-btn {
  flex: 1;
  padding: 24rpx;
  text-align: center;
  font-size: 28rpx;
  font-weight: 500;
}

.confirm-btn.cancel {
  color: #475569;
  border-right: 1px solid #e2e8f0;
}

.confirm-btn.danger {
  color: #ef4444;
  font-weight: 700;
}

/* Toast */
.toast {
  position: fixed;
  top: 160rpx;
  left: 50%;
  transform: translateX(-50%);
  z-index: 120;
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 20rpx 32rpx;
  border-radius: 100rpx;
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.2);
  animation: fadeIn 0.2s ease;
}

.toast.success {
  background: #10b981;
}

.toast.info {
  background: #1e293b;
}

.toast-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 36rpx;
  color: #fff;
}

.toast-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #fff;
}

/* Unauthenticated View */
.unauth-view {
  padding: 32rpx;
  padding-top: 64rpx;
  display: flex;
  justify-content: center;
}

.unauth-card {
  width: 100%;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(24px);
  border-radius: 48rpx;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 64rpx 48rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.unauth-icon-wrapper {
  width: 128rpx;
  height: 128rpx;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32rpx;
  box-shadow: 0 16rpx 48rpx rgba(59, 130, 246, 0.25);
}

.unauth-icon-wrapper .icon {
  font-family: 'Material Symbols Outlined';
  font-size: 64rpx;
  color: #fff;
}

.unauth-title {
  font-size: 36rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 16rpx;
}

.unauth-desc {
  font-size: 28rpx;
  color: #64748b;
  margin-bottom: 48rpx;
  line-height: 1.6;
}

.login-btn-large {
  width: 100%;
  height: 96rpx;
  background: #0f7ae6;
  border-radius: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 32rpx;
  font-weight: 600;
  box-shadow: 0 8rpx 24rpx rgba(15, 122, 230, 0.25);
  transition: all 0.2s;
}

.login-btn-large:active {
  transform: scale(0.98);
}


/* Announcement Styles */
.announcement-item {
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-sizing: border-box;
  width: 100%;
}

.ann-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.ann-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #0f172a;
}

.ann-date {
  font-size: 24rpx;
  color: #94a3b8;
}

.ann-content {
  font-size: 28rpx;
  color: #475569;
  line-height: 1.6;
}

/* FAQ Styles */
.faq-item {
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 24rpx;
  margin-bottom: 24rpx;
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-question {
  padding: 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-q-text {
  font-size: 30rpx;
  font-weight: 600;
  color: #0f172a;
}

.faq-icon {
  font-family: 'Material Symbols Outlined';
  font-size: 48rpx;
  color: #94a3b8;
  transition: transform 0.3s;
}

.faq-item.expanded .faq-icon {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 32rpx 32rpx;
  font-size: 28rpx;
  color: #475569;
  line-height: 1.6;
  background: rgba(15, 122, 230, 0.05);
  border-top: 1px solid rgba(0, 0, 0, 0.03);
  padding-top: 24rpx;
}

/* Feedback Styles */
.form-textarea {
  width: 100%;
  height: 240rpx;
  padding: 24rpx;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 24rpx;
  font-size: 28rpx;
  color: #0f172a;
  box-sizing: border-box;
}

.feedback-types {
  display: flex;
  gap: 16rpx;
}

.type-chip {
  padding: 16rpx 32rpx;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 100rpx;
  font-size: 26rpx;
  color: #64748b;
  transition: all 0.2s;
}

.type-chip.active {
  background: #0f7ae6;
  color: #fff;
  border-color: #0f7ae6;
  box-shadow: 0 4rpx 12rpx rgba(15, 122, 230, 0.2);
}

/* Icon Base */
.icon {
  font-family: 'Material Symbols Outlined';
}
</style>
