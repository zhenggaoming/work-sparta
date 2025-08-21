<template>
  <view class="help-container animated fadeIn fast">
    <!-- 头部 -->
    
    <view class="header gradient-bg">
      <view class="header-left" @click="goBack">
        <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
      </view>
      <view class="header-title">Help Center</view>
    </view>

    <!-- 搜索框 -->
    <view class="search-box">
      <input 
        type="text" 
        placeholder="Search help articles..." 
        v-model="searchQuery"
        @confirm="searchHelp"
      />
      <button @click="searchHelp">
        <uni-icons type="search" size="18" color="#fff"></uni-icons>
        Search
      </button>
    </view>

    <!-- 帮助问题列表 -->
    <view class="help-section">
      <view class="help-card">
        <view 
          class="help-item" 
          v-for="(item, index) in helpItems" 
          :key="index"
          @click="toggleAnswer(index)"
        >
          <text class="item-icon">{{ item.icon }}</text>
          <text class="item-title">{{ item.title }}</text>
          <text class="item-more">{{ activeIndex === index ? '▼' : '›' }}</text>
          
          <view class="answer-content" v-if="activeIndex === index">
            <text class="answer-text">{{ item.answer }}</text>
            <view class="steps" v-if="item.steps">
              <text class="step" v-for="(step, i) in item.steps" :key="i">
                {{ i+1 }}. {{ step }}
              </text>
            </view>
            <view class="note" v-if="item.note">
              <uni-icons type="info" size="16" color="#007aff"></uni-icons>
              <text>{{ item.note }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部联系客服 -->
    <view class="contact-section">
      <text class="contact-title">Need More Help?</text>
      <button class="contact-btn" @click="contactSupport">
        <uni-icons type="help" size="18" color="#fff"></uni-icons>
        Contact Support
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: '',
      activeIndex: null,
      helpItems: [
        {
          icon: '🔑',
          title: 'Forgot login password',
          answer: 'If you forgot your login password, follow these steps to reset it:',
          steps: [
            'Click "Forgot Password" on the login page',
            'Enter your registered email or phone number',
            'Verify with the code sent to your email/phone',
            'Set a new strong password',
            'Confirm and complete the reset process'
          ],
          note: 'If you also lost access to your email/phone, contact customer support for manual verification.'
        },
        {
          icon: '📱',
          title: 'Change bound phone number',
          answer: 'To change your bound phone number:',
          steps: [
            'Go to Account Security settings',
            'Select "Change Phone Number"',
            'Verify with current phone verification code',
            'Enter new phone number',
            'Verify with new phone verification code',
            'Complete the binding process'
          ],
          note: 'For security, withdrawals will be disabled for 24 hours after changing phone number.'
        },
        {
          icon: '💰',
          title: 'How to deposit coins',
          answer: 'Deposit coins to your account:',
          steps: [
            'Go to Assets > Deposit',
            'Select the cryptocurrency',
            'Copy the deposit address/scan QR code',
            'Send coins from your external wallet',
            'Wait for network confirmations',
            'See balance update in your account'
          ],
          note: 'Make sure to use the correct address for each coin type to avoid permanent loss.'
        },
        {
          icon: '💸',
          title: 'How to withdraw coins',
          answer: 'Withdraw coins from your account:',
          steps: [
            'Go to Assets > Withdraw',
            'Select the cryptocurrency',
            'Enter withdrawal address (double check!)',
            'Enter amount (mind minimums and fees)',
            'Complete security verification',
            'Submit and wait for processing'
          ],
          note: 'Always do a small test withdrawal first to verify the address is correct.'
        },
        {
          icon: '🏦',
          title: 'One-click fund hosting',
          answer: 'Our hosting service lets professionals manage your funds:',
          steps: [
            'Go to Assets > Fund Hosting',
            'Choose hosting strategy (Conservative/Balanced/Aggressive)',
            'Enter amount (minimum 0.1 BTC equivalent)',
            'Set hosting period (optional)',
            'Review and confirm agreement',
            'Monitor performance in your dashboard'
          ],
          note: 'Hosted funds may have lock-up periods. Past performance doesn\'t guarantee future results.'
        }
      ]
    }
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    toggleAnswer(index) {
      this.activeIndex = this.activeIndex === index ? null : index;
    },
    searchHelp() {
      // Search functionality would go here
      uni.showToast({
        title: 'Searching...',
        icon: 'none'
      });
    },
    contactSupport() {
      uni.navigateTo({
        url: '/pages/center/contactCustomerService'
      });
    }
  }
};
</script>

<style lang="scss">
page {
  background: #f5f7fa;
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

.help-container {
  padding: 20upx;
  padding-top: 130upx;

  /* 搜索框 */
  .search-box {
    display: flex;
    margin: 20upx 0;
    padding: 0 20upx;
    
    input {
      flex: 1;
      height: 80upx;
      padding: 0 20upx;
      background: #fff;
      border-radius: 12upx 0 0 12upx;
      font-size: 28upx;
      border: 1px solid #e5e5e5;
      border-right: none;
    }
    
    button {
      width: 160upx;
      height: 80upx;
      background: linear-gradient(135deg, #007aff, #00c6ff);
      color: #fff;
      border: none;
      border-radius: 0 12upx 12upx 0;
      font-size: 28upx;
      display: flex;
      align-items: center;
      justify-content: center;
      
      uni-icons {
        margin-right: 8upx;
      }
    }
  }

  /* 帮助问题部分 */
  .help-section {
    margin-top: 20upx;

    .help-card {
      background: #fff;
      border-radius: 24upx;
      box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);
      overflow: hidden;

      .help-item {
        display: flex;
        flex-direction: column;
        padding: 30upx;
        border-bottom: 1upx solid #f5f5f5;

        .item-header {
          display: flex;
          align-items: center;
        }

        .item-icon {
          font-size: 40upx;
          margin-right: 20upx;
        }

        .item-title {
          flex: 1;
          font-size: 28upx;
          color: #333;
          font-weight: 500;
        }

        .item-more {
          font-size: 36upx;
          color: #999;
          margin-left: 20upx;
        }

        .answer-content {
          margin-top: 20upx;
          padding-top: 20upx;
          border-top: 1upx dashed #eee;

          .answer-text {
            display: block;
            font-size: 26upx;
            color: #666;
            margin-bottom: 20upx;
          }

          .steps {
            display: flex;
            flex-direction: column;
            margin-bottom: 20upx;

            .step {
              font-size: 26upx;
              color: #666;
              margin-bottom: 10upx;
              line-height: 1.6;
            }
          }

          .note {
            display: flex;
            align-items: flex-start;
            padding: 16upx;
            background-color: #f0f9ff;
            border-radius: 8upx;
            color: #007aff;
            font-size: 24upx;
            line-height: 1.4;

            uni-icons {
              margin-right: 10upx;
              margin-top: 4upx;
            }
          }
        }
      }

      .help-item:last-child {
        border-bottom: none;
      }
    }
  }

  /* 联系客服部分 */
  .contact-section {
    margin-top: 40upx;
    text-align: center;

    .contact-title {
      display: block;
      font-size: 28upx;
      color: #666;
      margin-bottom: 20upx;
    }

    .contact-btn {
      width: 60%;
      height: 80upx;
      background: linear-gradient(135deg, #007aff, #00c6ff);
      color: #fff;
      border-radius: 40upx;
      font-size: 28upx;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4upx 12upx rgba(0, 122, 255, 0.3);
      
      uni-icons {
        margin-right: 10upx;
      }
    }
  }
}
</style>