<template>
  <view class="page">
    <!-- 头部 -->
	<view class="header">
	  <view class="header-left" @click="back">
	    <uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
	  </view>
	  <view class="header-title">Transaction Detail</view>
	</view>

    <!-- 详情内容 -->
    <view class="detail-content">
      <view class="detail-item">
        <text class="label">Type：</text>
        <text class="value">{{ detail.fundTypeText }}</text>
      </view>
      <view class="detail-item">
        <text class="label">Amount：</text>
        <text class="value">{{ detail.amount }} USDT</text>
      </view>
      <view class="detail-item">
        <text class="label">Time：</text>
        <text class="value">{{ formatTime(detail.createTime) }}</text>
      </view>
      <view class="detail-item">
        <text class="label">Status：</text>
        <text class="value">{{ detail.statusText }}</text>
      </view>
      <view class="detail-item">
        <text class="label">Description：</text>
        <text class="value">{{ detail.description || "No description" }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { userAccount_getTransactionDetail } from "@/common/api.js";
import heade from "@/components/heade.vue";
import { formatTime } from "@/common/util.js"; // 假设有一个格式化时间的工具函数

export default {
  components: {
    heade,
  },
  data() {
    return {
      detail: {}, // 详情数据
    };
  },
  onLoad(options) {
    this.getDetail(options.id);
  },
  methods: {
    // 获取详情
    async getDetail(id) {
      try {
        const res = await userAccount_getTransactionDetail({ id });
        if (res.data.code === 200) {
          this.detail = res.data.data;
          this.detail.fundTypeText = this.getFundType(this.detail.fundType);
          this.detail.statusText = this.getStatusText(this.detail.status);
        }
      } catch (error) {
        console.error("Failed to fetch transaction detail:", error);
      }
    },

    // 返回上一页
    back() {
      uni.navigateTo({
        url: "/pages/wallet/balance",
      });
    },

    // 获取资金类型文本
    getFundType(fundType) {
      switch (fundType) {
        case 1:
          return "Purchase";
        case 2:
          return "Sell";
        case 3:
          return "Recharge";
        case 4:
          return "Withdrawal";
        case 5:
          return "Deduction";
        case 6:
          return "Freeze";
        case 7:
          return "Reward";
        case 8:
          return "Rebate";
        default:
          return "Unknown";
      }
    },

    // 获取状态文本
    getStatusText(status) {
      switch (status) {
        case 1:
          return "Pending";
        case 2:
          return "Completed";
        case 3:
          return "Failed";
        default:
          return "Unknown";
      }
    },

    // 格式化时间
    formatTime(time) {
      return formatTime(time); // 使用工具函数格式化时间
    },
  },
};
</script>

<style lang="scss" scoped>
.page {
  padding-top: 40px;
  background-color: #f5f5f5;
  min-height: 100vh;
}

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
  .header-left {
    position: absolute;
    left: 20px;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .header-title {
    font-size: 18px;
    font-weight: bold;
    color: #333;
  }
}

.detail-content {
  padding: 20px;
  background-color: #fff;
  .detail-item {
    margin-bottom: 20px;
    .label {
      font-size: 14px;
      color: #666;
    }
    .value {
      font-size: 16px;
      color: #333;
      margin-top: 5px;
    }
  }
}
</style>
