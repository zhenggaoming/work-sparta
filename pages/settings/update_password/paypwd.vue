<template>
  <view class="container">
    <!-- 头部 -->

	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
		<uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Change Payment Password</view>
	</view>

    <!-- 输入区域 -->
    <view class="input-container">
      <view class="input-item">
        <input
          type="text"
          disabled
          v-model="inputValue"
          placeholder="Email Address"
          placeholder-class="placeholder"
        />
      </view>

      <view class="input-item">
        <input
          type="number"
          v-model="regCode"
          placeholder="Verification Code"
          placeholder-class="placeholder"
          maxlength="6"
        />
        <button
          class="send-code-btn"
          :disabled="codedsb || loading"
          @click="getCheckNum"
        >
          {{ codetime ? `${codetime}s` : "Send Code" }}
        </button>
      </view>
    </view>

    <!-- 下一步按钮 -->
    <button
      class="confirm-btn"
      :class="{ disabled: !inputValue || !regCode }"
      :disabled="!inputValue || !regCode || loading"
      @click="onzcTap"
    >
      <text v-if="!loading">Next</text>
      <text v-else>Processing...</text>
    </button>
  </view>
</template>

<script>
import { auth_sendUpdatePayPwdCode } from "@/common/api";

export default {
  data() {
    return {
      inputValue: "", // 邮箱
      regCode: "", // 验证码
      codedsb: false, // 验证码按钮禁用状态
      codetime: 0, // 倒计时
      loading: false, // 加载状态
    };
  },
  onLoad() {
    this.inputValue = uni.getStorageSync("email"); // 从缓存中获取邮箱
  },
  methods: {
    // 返回上一页
    goBack() {
      uni.navigateBack();
    },

    // 获取验证码
    async getCheckNum() {
      if (!this.inputValue) {
        uni.showToast({ title: "Email cannot be empty", icon: "none" });
        return;
      }

      this.loading = true;
      this.codedsb = true;

      try {
        const res = await auth_sendUpdatePayPwdCode({ email: this.inputValue });
        if (res.data.code === 200) {
          uni.showToast({ title: "Verification code sent", icon: "none" });
          this.startCountdown();
        } else {
          uni.showToast({ title: "Failed to send code", icon: "none" });
        }
      } catch (error) {
        uni.showToast({ title: "Network error", icon: "none" });
      } finally {
        this.loading = false;
      }
    },

    // 开始倒计时
    startCountdown() {
      this.codetime = 120;
      const timer = setInterval(() => {
        if (this.codetime > 0) {
          this.codetime--;
        } else {
          clearInterval(timer);
          this.codedsb = false;
        }
      }, 1000);
    },

    // 下一步
    async onzcTap() {
      if (!this.regCode) {
        uni.showToast({ title: "Verification code cannot be empty", icon: "none" });
        return;
      }

      uni.navigateTo({
        url: `/pages/settings/update_password2?code=${this.regCode}`,
      });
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
      height: 50px;
      font-size: 14px;	
      border-bottom: 1px solid #eee;
      padding-right: 40px;
    }
    .send-code-btn {
      position: absolute;
	  padding: 3px 8px; 
      height: 32px; 
      line-height: 22px; 
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      background-color: #007aff;
      color: #fff;
      border-radius: 5px;
      padding: 5px 10px;
      font-size: 12px;
      &:disabled {
        background-color: #ccc;
      }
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
