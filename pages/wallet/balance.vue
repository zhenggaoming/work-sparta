<template>
  <view class="page">
	<!-- 统一后的Header样式2 - 渐变色风格 -->
	<view class="header gradient-bg">
	  <view class="header-left" @click="back">
	    <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Points History</view>
	</view>
	
    <!-- 钱包余额卡片 -->
    <view class="balance-card">
      <text class="balance-label">Points Balance</text>
      <text class="balance-amount">{{ account.balance || "0.00" }} Points</text>
    </view>

    <!-- 筛选栏 -->
    <view class="filter-container">
      <picker
        mode="selector"
        :range="filterOptions"
        range-key="label"
        @change="onFilterChange"
      >
        <view class="filter-selector">
          <text>{{ filterOptions[filterIndex].label }}</text>
          <uni-icons type="arrowdown" size="14" color="#666"></uni-icons>
        </view>
      </picker>
    </view>

    <!-- 交易列表 -->
    <view class="transaction-list">
      <block v-for="(item, index) in listData" :key="index">
        <!-- 购买/出售条目 -->
        <view 
          class="transaction-item task-item" 
          v-if="[1, 2].includes(item.fundType)"
          @click="viewDetail(item)"
        >
          <view class="item-header">
            <text class="type-badge" :class="getTypeClass(item.fundType)">
              {{ getFundType(item.fundType) }}
            </text>
            <text class="amount" :class="getAmountClass(item.fundType)">
              {{ `${isPositive(item.fundType) ? '+' : '-'}${item.amount} USDT` }}
            </text>
          </view>
          
          <view class="item-details">
            <view class="detail-row">
              <text class="label">Task ID:</text>
              <text class="value">{{ item.taskId || 'N/A' }}</text>
            </view>
            <view class="detail-row">
              <text class="label">Task Amount:</text>
              <text class="value">{{ item.taskAmount || '0.00' }} USDT</text>
            </view>
            <view class="detail-row">
              <text class="label">Fee:</text>
              <text class="value">{{ item.taskFee || '0.00' }} USDT</text>
            </view>
            <view class="detail-row">
              <text class="label">Claim Time:</text>
              <text class="value">{{ formatTime(item.createTime) }}</text>
            </view>
          </view>
        </view>

        <!-- 充值/提现条目 -->
        <view 
          class="transaction-item transfer-item" 
          v-if="[3, 4].includes(item.fundType)"
          @click="viewDetail(item)"
        >
          <view class="item-header">
            <text class="type-badge" :class="getTypeClass(item.fundType)">
              {{ getFundType(item.fundType) }}
            </text>
            <text class="amount" :class="getAmountClass(item.fundType)">
              {{ `${isPositive(item.fundType) ? '+' : '-'}${item.amount} USDT` }}
            </text>
          </view>
          
          <view class="item-details">
            <view class="detail-row">
              <text class="label">Amount:</text>
              <text class="value">{{ item.amount }} USDT</text>
            </view>
            <view class="detail-row">
              <text class="label">Fee:</text>
              <text class="value">{{ item.fee || '0.00' }} USDT</text>
            </view>
            <view class="detail-row">
              <text class="label">Exchange Rate:</text>
              <text class="value">{{ item.exchangeRate || '1.00' }}</text>
            </view>
            <view class="detail-row">
              <text class="label">Time:</text>
              <text class="value">{{ formatTime(item.createTime) }}</text>
            </view>
          </view>
        </view>
      </block>

      <!-- 加载更多 -->
      <view class="load-more">
        <uni-load-more
          :status="status"
          :content-text="contentText"
          v-if="listData.length > 0"
        ></uni-load-more>
      </view>
      
      <!-- 空状态 -->
      <view class="empty-state" v-if="listData.length === 0">
        <image src="/static/images/empty-transaction.png" mode="aspectFit"></image>
        <text class="empty-text">No transaction records</text>
      </view>
    </view>
  </view>
</template>

<script>
import { userAccount_getUserAccAndHistory } from "@/common/api.js";
import { formatTime } from "@/common/util.js";

export default {
  data() {
    return {
      listData: [],
      account: {},
      pageSize: 10,
      pageNo: 1,
      status: "more",
      contentText: {
        contentdown: "Pull up to load more",
        contentrefresh: "Loading...",
        contentnomore: "No more data",
      },
      filterOptions: [
        { label: "All", value: "" },
        { label: "Purchase", value: 1 },
        { label: "Sell", value: 2 },
        { label: "Recharge", value: 3 },
        { label: "Withdrawal", value: 4 },
      ],
      filterIndex: 0,
    };
  },
  onShow() {
    this.getList();
    this.pageNo = 1;
  },
  methods: {
    async getList() {
      try {
        const res = await userAccount_getUserAccAndHistory({
          fundType: this.filterOptions[this.filterIndex].value,
          pageNo: this.pageNo,
          pageSize: this.pageSize,
        });
        if (res.data.code === 200) {
          if (res.data.data.page.records.length === 0) {
            this.status = "noMore";
          } else {
            this.listData = this.pageNo === 1 
              ? res.data.data.page.records 
              : [...this.listData, ...res.data.data.page.records];
            this.status = "more";
          }
          this.account = res.data.data.account;
        }
      } catch (error) {
        console.error("Failed to fetch records:", error);
      }
    },
    back() {
      uni.switchTab({
        url: "/pages/user/user",
      });
    },
    onPullDownRefresh() {
      setTimeout(() => {
        uni.stopPullDownRefresh();
        this.pageNo = 1;
        this.listData = [];
        this.getList();
      }, 500);
    },
    onReachBottom() {
      if (this.status === "noMore") return;
      uni.showNavigationBarLoading();
      setTimeout(() => {
        this.pageNo++;
        this.getList();
        uni.hideNavigationBarLoading();
      }, 500);
    },
    onFilterChange(e) {
      this.filterIndex = e.detail.value;
      this.pageNo = 1;
      this.listData = [];
      this.getList();
    },
    getFundType(fundType) {
      const types = {
        1: "Purchase",
        2: "Sell",
        3: "Recharge",
        4: "Withdrawal"
      };
      return types[fundType] || "Unknown";
    },
    isPositive(fundType) {
      return [1, 2, 3].includes(fundType);
    },
    getTypeClass(fundType) {
      return {
        1: "type-purchase",
        2: "type-sell",
        3: "type-recharge",
        4: "type-withdrawal"
      }[fundType] || "";
    },
    getAmountClass(fundType) {
      return this.isPositive(fundType) ? "positive" : "negative";
    },
    formatTime(time) {
      return formatTime(time);
    },
    viewDetail(item) {
      uni.navigateTo({
        url: `/pages/wallet/balance-detail?id=${item.id}`,
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.page {
  padding-top: 10px;
  background-color: #f8f9fa;
  min-height: 100vh;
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

.balance-card {
  background: linear-gradient(135deg, #4a6cf7 0%, #2541b2 100%);
  border-radius: 12px;
  padding: 20px;
  margin: 70px 15px 15px;
  color: white;
  box-shadow: 0 4px 12px rgba(74, 108, 247, 0.2);
  .balance-label {
    font-size: 14px;
    opacity: 0.9;
  }
  .balance-amount {
    display: block;
    font-size: 28px;
    font-weight: 700;
    margin-top: 5px;
  }
}

.filter-container {
  padding: 0 15px;
  margin-bottom: 10px;
  .filter-selector {
    background-color: #fff;
    border-radius: 8px;
    padding: 10px 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    color: #333;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
}

.transaction-list {
  padding: 0 15px;
  
  .transaction-item {
    background-color: #fff;
    border-radius: 12px;
    margin-bottom: 15px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
    
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      border-bottom: 1px solid #f0f0f0;
      
      .type-badge {
        font-size: 12px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 12px;
        
        &.type-purchase {
          background-color: rgba(82, 196, 26, 0.1);
          color: #52c41a;
        }
        &.type-sell {
          background-color: rgba(24, 144, 255, 0.1);
          color: #1890ff;
        }
        &.type-recharge {
          background-color: rgba(114, 46, 209, 0.1);
          color: #722ed1;
        }
        &.type-withdrawal {
          background-color: rgba(245, 34, 45, 0.1);
          color: #f5222d;
        }
      }
      
      .amount {
        font-size: 16px;
        font-weight: 700;
        
        &.positive {
          color: #52c41a;
        }
        &.negative {
          color: #f5222d;
        }
      }
    }
    
    .item-details {
      padding: 15px;
      
      .detail-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        font-size: 13px;
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .label {
          color: #666;
          min-width: 100px;
        }
        
        .value {
          color: #333;
          text-align: right;
          flex: 1;
          font-weight: 500;
        }
      }
    }
  }
  
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 50px 0;
    
    image {
      width: 150px;
      height: 150px;
      opacity: 0.6;
      margin-bottom: 15px;
    }
    
    .empty-text {
      font-size: 14px;
      color: #999;
    }
  }
}

.load-more {
  padding: 15px;
  text-align: center;
  font-size: 13px;
  color: #999;
}
</style>