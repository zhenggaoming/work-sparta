<template>
  <view class="page">
	<!-- 统一后的Header样式2 - 渐变色风格 -->
	<view class="header gradient-bg">
	  <view class="header-left" @click="back">
	    <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">My Points</view>
	</view>

    <!-- 钱包内容 -->
    <view class="wallet-content">
      <view class="wallet-main">
        <view class="balance-section">
          <view class="balance-icon">
            <uni-icons type="wallet" size="60" color="#033fff"></uni-icons>
          </view>
          <view class="balance-title">Points Balance</view>
          <view class="balance-amount">{{ list.balance }}</view>
          <view class="frozen-amount">
            Frozen Points
          </view>
		  <view class="frozen-amount">
		    <span>{{ list.unbalance }}</span>
		  </view>
        </view>

        <!-- 操作按钮 -->
        <view class="wallet-buttons">
          <button class="recharge-btn" @click="navigateTo('/pages/wallet/recharge/recharge')">
            Recharge
          </button>
          <button class="withdraw-btn" @click="navigateTo('/pages/wallet/withdraw/withdraw')">
            Withdraw
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { user_getUserDetail } from "@/common/api.js";
import uniIcons from "@/components/uni-icons/uni-icons.vue"; // 引入 UniUI 图标组件

export default {
  components: {
    uniIcons, // 注册 UniUI 图标组件
  },
  data() {
    return {
      list: {}, // 钱包数据
    };
  },
  onShow() {
    this.fetchUserDetail(); // 页面显示时获取用户详情
  },
  methods: {
    // 获取用户详情
    async fetchUserDetail() {
      try {
        const res = await user_getUserDetail();
        if (res.data.code === 200) {
          this.list = res.data.data;
        }
      } catch (error) {
        console.error("Failed to fetch user details:", error);
      }
    },

    // 导航到指定页面
    navigateTo(url) {
      uni.navigateTo({
        url,
        animationType: "slide-in-bottom",
      });
    },

    // 返回上一页
    back() {
      uni.switchTab({
        url: "/pages/user/user",
      });
    },

    // 跳转到余额详情页
    tobalance() {
      uni.navigateTo({
        url: "/pages/wallet/balance",
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.page {
  padding-top: 88upx;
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

.wallet-content {
  margin-top: 100px;
  padding: 20px;
  .wallet-main {
    background-color: #fff;
    border-radius: 16px;
    padding: 20px;
    box-shadow: 0px 2px 16px 2px rgba(0, 0, 0, 0.1);
    text-align: center;
    .balance-section {
      .balance-icon {
        margin-bottom: 20px;
      }
      .balance-title {
        font-size: 18px;
        font-weight: 400;
        color: #262626;
      }
      .balance-amount {
        font-size: 48px;
        font-weight: bold;
        color: #262626;
        margin-top: 10px;
      }
      .frozen-amount {
        font-size: 14px;
        color: #ffaa01;
        margin-top: 10px;
        span {
          font-weight: 500;
        }
      }
    }
    .wallet-buttons {
      margin-top: 40px;
      display: flex;
      justify-content: space-between;
      button {
        flex: 1;
        height: 45px;
        border-radius: 10px;
        font-size: 16px;
        font-weight: 500;
        &:first-child {
          margin-right: 10px;
        }
      }
      .recharge-btn {
        background-color: #033fff;
        color: #fff;
      }
      .withdraw-btn {
        background-color: #f2f2f2;
        color: #033fff;
      }
    }
  }
}
</style>
