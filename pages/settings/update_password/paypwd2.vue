<template>
  <view class="container">
	
	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
	    <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Set Payment Password</view>
	</view>

    <!-- 输入区域 -->
    <view class="input-container">
      <view class="input-item">
        <input
          type="text"
          v-model="pswd"
          placeholder="Set your password"
          placeholder-class="placeholder"
          maxlength="20"
          :password="showPassword"
        />
        <image
          :src="showPassword ? '@/static/eye-close.png' : '@/static/eye-open.png'"
          class="eye-icon"
          @click="showPassword = !showPassword"
        />
      </view>

      <view class="input-item">
        <input
          type="text"
          v-model="ispswd"
          placeholder="Confirm your password"
          placeholder-class="placeholder"
          maxlength="20"
          :password="showConfirmPassword"
        />
        <image
          :src="showConfirmPassword ? '@/static/eye-close.png' : '@/static/eye-open.png'"
          class="eye-icon"
          @click="showConfirmPassword = !showConfirmPassword"
        />
      </view>
    </view>

    <!-- 确认按钮 -->
    <button
      class="confirm-btn"
      :class="{ disabled: !pswd || !ispswd }"
      :disabled="!pswd || !ispswd || loading"
      @click="onzcTap"
    >
      <text v-if="!loading">Confirm</text>
      <text v-else>Processing...</text>
    </button>
  </view>
</template>

<script>
import { auth_updatePayPwdCode } from "@/common/api";

export default {
  data() {
    return {
      pswd: "", // 新密码
      ispswd: "", // 确认密码
      showPassword: true, // 是否显示密码
      showConfirmPassword: true, // 是否显示确认密码
      loading: false, // 加载状态
      regCode: "", // 验证码
    };
  },
  onLoad(event) {
    this.regCode = event.code; // 获取上一页传递的验证码
  },
  methods: {
    // 返回上一页
    goBack() {
      uni.navigateBack();
    },

    // 设置新密码
    async onzcTap() {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,16}$/;

      if (!this.pswd || !this.ispswd) {
        uni.showToast({ title: "Password cannot be empty", icon: "none" });
        return;
      }
      if (!passwordRegex.test(this.pswd)) {
        uni.showToast({
          title: "Password must be 6-16 characters with letters and numbers",
          icon: "none",
        });
        return;
      }
      if (this.pswd !== this.ispswd) {
        uni.showToast({ title: "Passwords do not match", icon: "none" });
        return;
      }

      this.loading = true;

      try {
        const res = await auth_updatePayPwdCode({
          password: this.pswd,
          code: this.regCode,
        });
        if (res.data.code === 200) {
          uni.showToast({ title: "Password updated successfully" });
          uni.navigateTo({ url: "/pages/settings/settings" });
        } else {
          uni.showToast({ title: "Failed to update password", icon: "none" });
        }
      } catch (error) {
        uni.showToast({ title: "Network error", icon: "none" });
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
  margin-top: 50px;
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
