<template>
  <view class="security-container animated fadeIn fast">
    <!-- 头部 -->
<!--    <view class="header">
      <view class="back-icon" @click="goBack">‹</view>
      <text class="header-title">Security Center</text>
    </view> -->

	<!-- 统一后的Header样式2 - 渐变色风格 -->
	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
		<uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Security Center</view>
	</view>

    <!-- 安全选项 -->
    <view class="security-section">
      <view class="security-card">
        <view class="security-item" @click="navTo('/pages/settings/update_password/editpwd')">
          <text class="item-icon">🔐</text>
          <text class="item-title">Change Password</text>
          <text class="item-more">›</text>
        </view>
        <view class="security-item" @click="navTo('/pages/settings/update_password/update_password')">
          <text class="item-icon">🔒</text>
          <text class="item-title">Change Payment Password</text>
          <text class="item-more">›</text>
        </view>
        <view class="security-item" @click="navTo('/pages/user/security-questions')">
          <text class="item-icon">❓</text>
          <text class="item-title">Security Questions</text>
          <text class="item-more">›</text>
        </view>
      </view>
    </view>

    <!-- 安全提示 -->
    <view class="security-tips">
      <text class="tips-title">Security Tips</text>
      <view class="tips-content">
        <text>1. Use a strong password and change it regularly.</text>
        <text>2. Enable two-factor authentication for added security.</text>
        <text>3. Keep your phone number and email address up to date.</text>
      </view>
    </view>
  </view>
</template>

<script>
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
  },
};
</script>

<style lang="scss">
page {
  background: #f5f7fa;
}

.security-container {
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

  .security-section {
    margin-top: 100upx;

    .security-card {
      background: #fff;
      border-radius: 24upx;
      box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

      .security-item {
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

      .security-item:last-child {
        border-bottom: none;
      }
    }
  }

  .security-tips {
    margin-top: 40upx;
    padding: 30upx;
    background: #fff;
    border-radius: 24upx;
    box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

    .tips-title {
      font-size: 32upx;
      font-weight: bold;
      color: #333;
      margin-bottom: 20upx;
    }

    .tips-content {
      display: flex;
      flex-direction: column;

      text {
        font-size: 24upx;
        color: #666;
        margin-bottom: 10upx;
      }
    }
  }
}
</style>
