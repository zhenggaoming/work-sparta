<template>
  <view class="settings-container animated fadeIn fast">
    <!-- 头部 -->
	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
		<uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Settings</view>
	</view>
	
    <!-- 设置选项 -->
    <view class="settings-section">
      <view class="settings-card">
        <view class="settings-item" @click="navTo('/pages/settings/account')">
          <text class="item-icon">👤</text>
          <text class="item-title">Account Settings</text>
          <text class="item-more">›</text>
        </view>

        <view class="settings-item" @click="navTo('/pages/settings/security')">
          <text class="item-icon">🔒</text>
          <text class="item-title">Security Settings</text>
          <text class="item-more">›</text>
        </view>

        <view class="settings-item" @click="navTo('/pages/settings/notifications')">
          <text class="item-icon">🔔</text>
          <text class="item-title">Notification Settings</text>
          <text class="item-more">›</text>
        </view>

        <view class="settings-item" @click="navTo('/pages/settings/language')">
          <text class="item-icon">🌐</text>
          <text class="item-title">Language Settings</text>
          <text class="item-more">›</text>
        </view>

        <view class="settings-item" @click="navTo('/pages/settings/theme')">
          <text class="item-icon">🎨</text>
          <text class="item-title">Theme Settings</text>
          <text class="item-more">›</text>
        </view>

        <view class="settings-item" @click="navTo('/pages/center/help')">
          <text class="item-icon">❓</text>
          <text class="item-title">Help & Support</text>
          <text class="item-more">›</text>
        </view>

        <view class="settings-item" @click="toLogout">
          <text class="item-icon">🚪</text>
          <text class="item-title">Log Out</text>
          <text class="item-more">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapMutations } from "vuex";

export default {
  methods: {
    // 返回个人中心页面
    goBack() {
      uni.navigateBack();
    },
    // 跳转到指定页面
    navTo(url) {
      uni.navigateTo({
        url,
      });
    },
    // 退出登录
    toLogout() {
      uni.showModal({
        content: "Are you sure you want to log out?",
        cancelText: "Cancel",
        confirmText: "Log Out",
        success: (e) => {
          if (e.confirm) {
            // 清除本地存储的 token 和 email
            uni.removeStorageSync("token");
            uni.removeStorageSync("email");

            // 提示退出成功
            uni.showToast({
              title: "Logged out successfully",
              icon: "none",
              success: () => {
                // 跳转到登录页面
                setTimeout(() => {
                  uni.navigateTo({
                    url: "/pages/public/login",
                  });
                }, 2000);
              },
            });
          }
        },
      });
    },
  },
};
</script>

<style lang="scss">
page {
  background: #f5f7fa;
}

.settings-container {
  padding: 20upx;

/* 统一的基础Header样式 */
.header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: #fff;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
  height: 60px;
  
  .header-left {
    position: absolute;
    left: 20px;
    display: flex;
    align-items: center;
  }
  
  .header-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    text-align: center;
  }
  
  /* 渐变色背景变体 */
  &.gradient-bg {
    background: linear-gradient(135deg, #007aff, #00c6ff);
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
    box-shadow: 0 4px 12px rgba(0, 122, 255, 0.2);
    
    .header-title {
      color: #fff;
    }
  }
}

  .settings-section {
    margin-top: 100upx;

    .settings-card {
      background: #fff;
      border-radius: 24upx;
      box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

      .settings-item {
        display: flex;
        align-items: center;
        padding: 30upx;
        border-bottom: 1upx solid #f5f5f5;

        .item-icon {
          font-size: 40upx;
          margin-right: 20upx;
        }

        .item-title {
          flex: 1;
          font-size: 28upx;
          color: #333;
        }

        .item-more {
          font-size: 40upx;
          color: #999;
        }
      }

      .settings-item:last-child {
        border-bottom: none;
      }
    }
  }
}
</style>