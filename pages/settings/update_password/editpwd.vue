<template>
  <view class="container">
    <!-- 头部 -->
	
	<!-- 统一后的Header样式2 - 渐变色风格 -->
	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
	    <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Modify Login Password</view>
	</view>

    <!-- 输入区域 -->
    <view class="input-container">
      <view class="input-item">
        <input
          type="text"
          placeholder="Current Password"
          placeholder-class="placeholder"
          maxlength="20"
          :password="showCurrentPassword"
          v-model="currentPassword"
        />
        <image
          :src="showCurrentPassword ? '@/static/eye-close.png' : '@/static/eye-open.png'"
          class="eye-icon"
          @click="showCurrentPassword = !showCurrentPassword"
        />
      </view>

      <view class="input-item">
        <input
          type="text"
          placeholder="New Password"
          placeholder-class="placeholder"
          maxlength="20"
          :password="showNewPassword"
          v-model="newPassword"
        />
        <image
          :src="showNewPassword ? '@/static/eye-close.png' : '@/static/eye-open.png'"
          class="eye-icon"
          @click="showNewPassword = !showNewPassword"
        />
      </view>

      <view class="input-item">
        <input
          type="text"
          placeholder="Confirm New Password"
          placeholder-class="placeholder"
          maxlength="20"
          :password="showConfirmPassword"
          v-model="confirmPassword"
        />
        <image
          :src="showConfirmPassword ? '@/static/eye-close.png' : '@/static/eye-open.png'"
          class="eye-icon"
          @click="showConfirmPassword = !showConfirmPassword"
        />
      </view>
    </view>

    <!-- 确认按钮 -->
    <button class="confirm-btn" :disabled="loading" @click="changePassword">
      <text v-if="!loading">Confirm</text>
      <text v-else>Processing...</text>
    </button>
  </view>
</template>

<script>
import { user_updatePwd } from "@/common/api";

export default {
  data() {
    return {
      currentPassword: "", // 当前密码
      newPassword: "", // 新密码
      confirmPassword: "", // 确认密码
      showCurrentPassword: true, // 是否显示当前密码
      showNewPassword: true, // 是否显示新密码
      showConfirmPassword: true, // 是否显示确认密码
      loading: false, // 按钮加载状态
    };
  },
  methods: {
    // 返回个人中心页面
    goBack() {
      uni.navigateBack();
    },

    // 修改密码
    async changePassword() {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,16}$/;

      if (!this.currentPassword) {
        uni.showToast({ title: "Current password cannot be empty", icon: "none" });
        return;
      }
      if (!this.newPassword) {
        uni.showToast({ title: "New password cannot be empty", icon: "none" });
        return;
      }
      if (!this.confirmPassword) {
        uni.showToast({ title: "Please confirm your new password", icon: "none" });
        return;
      }
      if (!passwordRegex.test(this.newPassword)) {
        uni.showToast({ title: "Password must be 6-16 characters with letters and numbers", icon: "none" });
        return;
      }
      if (this.newPassword !== this.confirmPassword) {
        uni.showToast({ title: "Passwords do not match", icon: "none" });
        return;
      }

      this.loading = true;

      try {
        const res = await user_updatePwd({
          oldPassword: this.currentPassword,
          newPassword: this.newPassword,
        });

        if (res.data.code === 200) {
          uni.showToast({ title: "Password changed successfully" });
          uni.removeStorageSync("token");
          uni.navigateTo({ url: "/pages/public/login" });
        } else {
          uni.showToast({ title: res.data.message || "Failed to change password", icon: "none" });
        }
      } catch (error) {
        uni.showToast({ title: "Network error, please try again", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.container {
  padding: 20px;
  background-color: #f5f5f5;
  height: 100vh;
}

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

.input-container {
  margin-top: 45px;
  background-color: #fff;
  border-radius: 10px;
  padding: 15px;
  .input-item {
    position: relative;
    margin-bottom: 20px;
    input {
      width: 100%;
      height: 40px;
      font-size: 14px;
      border-bottom: 1px solid #eee;
      padding-right: 40px;
    }
    .eye-icon {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
    }
  }
}

.confirm-btn {
  width: 100%;
  height: 45px;
  background-color: #007aff;
  color: #fff;
  border-radius: 10px;
  font-size: 16px;
  margin-top: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  &:disabled {
    background-color: #ccc;
  }
}
</style>