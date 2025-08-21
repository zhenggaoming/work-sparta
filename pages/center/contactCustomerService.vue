<template>
  <view class="contact-container animated fadeIn fast">
    <!-- 头部 -->
<!--    <view class="header">
      <view class="back-icon" @click="goBack">‹</view>
      <text class="header-title">Contact Customer Service</text>
    </view> -->

	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
		<uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Contact Customer Service</view>
	</view>

    <!-- 客服信息 -->
    <view class="contact-section">
      <view class="contact-card">
        <view class="contact-item">
          <text class="item-icon">📞</text>
          <text class="item-title">Telegram Support</text>
          <text class="item-subtitle">Click below to contact us via Telegram</text>
        </view>

        <!-- 打开 Telegram 按钮 -->
        <view class="telegram-btn" @click="openTelegram">
          <text>Open Telegram</text>
        </view>

        <!-- 复制 TG 链接按钮 -->
        <view class="copy-btn" @click="copyTelegramLink">
          <text>Copy Telegram Link</text>
        </view>
      </view>

      <view class="contact-tips">
        <text class="tips-title">Contact Tips</text>
        <view class="tips-content">
          <text>1. Please provide your account email for faster assistance.</text>
          <text>2. Describe your issue clearly and include screenshots if possible.</text>
          <text>3. Our support team will respond within 24 hours.</text>
        </view>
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
    // 打开 Telegram
    openTelegram() {
      const telegramUrl = "https://t.me/missan3366"; // 替换为实际的 Telegram 链接
      // 在 H5 环境下使用 window.open
      if (process.env.VUE_APP_PLATFORM === 'h5') {
        window.open(telegramUrl, '_blank');
      }
      // 在 App 环境下使用 uni.navigateTo 或 uni.openLink
      else {
        uni.navigateTo({
          url: `/pages/webview/webview?url=${encodeURIComponent(telegramUrl)}`,
        });
        // 或者直接使用 uni.openLink（如果支持）
        // uni.openLink({ url: telegramUrl });
      }
    },
    // 复制 TG 链接
    copyTelegramLink() {
      const telegramUrl = "https://t.me/missan3366"; // 替换为实际的 Telegram 链接
      uni.setClipboardData({
        data: telegramUrl,
        success: () => {
          uni.showToast({
            title: "Link copied to clipboard. Please open Telegram manually.",
            icon: "none",
          });
        },
        fail: () => {
          uni.showToast({
            title: "Failed to copy link",
            icon: "none",
          });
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

.contact-container {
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

  .contact-section {
    margin-top: 80upx;

    .contact-card {
      background: #fff;
      border-radius: 24upx;
      padding: 40upx 30upx;
      box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

      .contact-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;

        .item-icon {
          font-size: 60upx;
          margin-bottom: 20upx;
        }

        .item-title {
          font-size: 32upx;
          font-weight: bold;
          color: #333;
        }

        .item-subtitle {
          font-size: 24upx;
          color: #666;
          margin-top: 10upx;
        }
      }

      .telegram-btn {
        background: #007aff;
        padding: 20upx;
        border-radius: 50upx;
        text-align: center;
        font-size: 28upx;
        color: #fff;
        margin-top: 40upx;
      }

      .copy-btn {
        background: #f5f7fa;
        padding: 20upx;
        border-radius: 50upx;
        text-align: center;
        font-size: 28upx;
        color: #007aff;
        margin-top: 20upx;
        border: 1upx solid #007aff;
      }
    }

    .contact-tips {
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
}
</style>