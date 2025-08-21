<template>
  <view class="order-detail-container">
    <!-- Header -->
    <heade class="header">
      <view class="left" slot="left" @tap="goBack">
        <text class="back-icon">←</text>
      </view>
      <view class="center" slot="center">Order Details</view>
    </heade>

    <!-- Order Status Card -->
    <view class="status-card" :class="getStatusText(order.status)">
      <view class="status-icon">
        <text class="icon">{{ getStatusIcon(order.status) }}</text>
      </view>
      <view class="status-text">
        <text class="status">{{ getStatusText(order.status) }}</text>
        <text class="amount">{{ formatAmount(order.totalLocalAmount) }} INR</text>
      </view>
      <view class="countdown" v-if="order.timeLeft && isPendingOrder(order.status)">
        {{ formatCountdown(order.timeLeft) }}
      </view>
    </view>

    <!-- Order Summary -->
    <view class="section-card">
      <view class="section-title">Order Summary</view>
      <view class="info-row">
        <text class="label">Order ID</text>
        <text class="value">{{ order.payOrderId }}</text>
      </view>
      <view class="info-row">
        <text class="label">Order Type</text>
        <text class="value" :class="order.goodsType === 1 ? 'buy' : 'sell'">
          {{ order.goodsType === 1 ? 'Buy' : 'Sell' }}
        </text>
      </view>
      <view class="info-row">
        <text class="label">Created Time</text>
        <text class="value">{{ formatTime(order.createTime) }}</text>
      </view>
      <view class="info-row" v-if="order.paySuccTime">
        <text class="label">Completed Time</text>
        <text class="value">{{ formatTime(order.paySuccTime) }}</text>
      </view>
    </view>

    <!-- Transaction Details -->
    <view class="section-card">
      <view class="section-title">Transaction Details</view>
      <view class="info-row" v-if="order.goodsType === 1">
        <text class="label">Task ID</text>
        <text class="value">{{ order.goodsId }}</text>
      </view>
      <view class="info-row">
        <text class="label">Order Amount</text>
        <text class="value">{{ formatAmount(order.totalLocalAmount) }} INR</text>
      </view>
      <view class="info-row">
        <text class="label">Exchange Rate</text>
        <text class="value">{{ formatRatio(order.ratio) }} %</text>
      </view>
      <view class="info-row">
        <text class="label">Receivable Points</text>
        <text class="value">{{ formatAmount(order.inHandAmount) }} Points</text>
      </view>
    </view>

    <!-- Payment Information -->
    <view class="section-card" v-if="order.goodsType === 1 && (order.bankCard || order.payProofUrlArray)">
      <view class="section-title">Payment Information</view>
      
      <!-- Bank Info -->
      <template v-if="order.bankCard">
        <view class="info-row">
          <text class="label">Account Name</text>
          <text class="value">
            {{ order.status === 4 ? maskText(order.userName) : order.userName }}
          </text>
        </view>
        <view class="info-row">
          <text class="label">Account Number</text>
          <view class="value-container">
            <text class="value">
              {{ order.status === 4 ? maskBankCard(order.bankCard) : order.bankCard }}
            </text>
            <text class="copy-btn" @tap="copyToClipboard(order.bankCard)" v-if="isPendingOrder(order.status)">
              Copy
            </text>
          </view>
        </view>
        <view class="info-row">
          <text class="label">Bank Name</text>
          <text class="value">{{ order.bankName }}</text>
        </view>
      </template>

      <!-- Payment Proof -->
      <template v-if="order.payProofUrlArray && order.payProofUrlArray.length > 0">
        <view class="info-row">
          <text class="label">Payment Proof</text>
          <view class="proof-images">
            <image 
              v-for="(img, idx) in order.payProofUrlArray" 
              :key="idx" 
              :src="img" 
              mode="aspectFill"
              class="proof-image"
              @tap="previewImage(img)"
            ></image>
          </view>
        </view>
        <view class="info-row" v-if="order.payProofDesc">
          <text class="label">Payment Note</text>
          <text class="value">{{ order.payProofDesc }}</text>
        </view>
      </template>
    </view>

    <!-- Action Buttons -->
    <view class="action-buttons" v-if="isPendingOrder(order.status)">
      <u-button 
        type="error" 
        text="Cancel Order" 
        @click="openCancelModal"
        class="action-btn"
      ></u-button>
      <u-button 
        type="primary" 
        text="Finished Order" 
        @click="confirmPayment"
        class="action-btn"
        v-if="order.goodsType === 1 && order.status === 1"
      ></u-button>
    </view>

    <!-- Cancellation Reason -->
    <view class="section-card" v-if="order.status === 7 && order.reason">
      <view class="section-title">Cancellation Reason</view>
      <view class="info-row">
        <text class="reason">{{ order.reason }}</text>
      </view>
    </view>

    <!-- Cancel Order Modal -->
    <u-modal 
      :show="showCancelModal"
      @close="showCancelModal = false"
      title="Cancel Order"
      :showConfirmButton="false"
      :showCancelButton="false"
    >
      <view class="cancel-modal-content">
        <text class="cancel-tip">Please provide the reason for cancellation:</text>
        <u-input 
          v-model="cancelReason"
          type="textarea"
          placeholder="Enter cancellation reason..."
          height="150"
          border="surround"
        ></u-input>
        <view class="modal-buttons">
          <button class="btn-submit" @click="handleCancelOrder">Submit</button>
          <button class="btn-cancel" @click="showCancelModal = false">Cancel</button>
        </view>
      </view>
    </u-modal>
  </view>
</template>

<script>
import { order_userOrderDetail, order_cancelOrder, order_confirmPayment } from '@/common/api.js';
import heade from '@/components/heade';

export default {
  components: {
    heade
  },
  data() {
    return {
      orderId: '',
      order: {
        payOrderId: '',
        goodsType: 1,
        status: 0,
        amount: 0,
        ratio: 0,
        localAmount: 0,
        createTime: '',
        bankCard: '',
        bankName: '',
        userName: '',
        bankType: null,
        paySuccTime: null,
        goodsId: null,
        payProofUrlArray: [],
        reason: '',
        timeLeft: 0
      },
      showCancelModal: false,
      cancelReason: ''
    };
  },
  onLoad(options) {
    this.orderId = options.id;
    this.loadOrderDetail();
  },
  methods: {
    openCancelModal() {
      this.cancelReason = '';
      this.showCancelModal = true;
    },

    async handleCancelOrder() {
      if (!this.cancelReason.trim()) {
        uni.showToast({ title: 'Please enter cancellation reason', icon: 'none' });
        return;
      }

      try {
        uni.showLoading({ title: 'Processing...', mask: true });
        const res = await order_cancelOrder({
          payOrderId: this.orderId,
          reason: this.cancelReason.trim()
        });

        if (res.data.code === 200) {
          uni.showToast({ title: 'Order cancelled successfully' });
          this.showCancelModal = false;
          this.loadOrderDetail();
        } else {
          uni.showToast({ title: res.data.message || 'Failed to cancel order', icon: 'none' });
        }
      } catch (error) {
        console.error('Cancel order error:', error);
        uni.showToast({ title: 'Failed to cancel order', icon: 'none' });
      } finally {
        uni.hideLoading();
      }
    },

    async confirmPayment() {
      try {
        uni.showLoading({ title: 'Confirming...', mask: true });
        const res = await order_confirmPayment(this.orderId);
        if (res.data.code === 200) {
          uni.showToast({ title: 'Payment confirmed successfully' });
          this.loadOrderDetail();
        } else {
          uni.showToast({ title: res.data.message || 'Failed to confirm payment', icon: 'none' });
        }
      } catch (error) {
        uni.showToast({ title: 'Failed to confirm payment', icon: 'none' });
        console.error('confirmPayment error:', error);
      } finally {
        uni.hideLoading();
      }
    },

    async loadOrderDetail() {
      uni.showLoading({ title: 'Loading...', mask: true });
      try {
        const res = await order_userOrderDetail(this.orderId);
        if (res.data.code === 200) {
          this.order = {
            ...this.order,
            ...res.data.data,
            payProofUrlArray: res.data.data.payProofUrl ? JSON.parse(res.data.data.payProofUrl) : []
          };
        }
      } catch (error) {
        console.error('Error loading order details:', error);
        uni.showToast({ title: 'Failed to load order details', icon: 'none' });
      } finally {
        uni.hideLoading();
      }
    },
    
    getStatusText(status) {
      const statusMap = {
        0: 'Pending',
        1: 'Pending Payment',
        2: 'Pending Confirmation',
        3: 'Processing',
        4: 'Completed',
        5: 'Delayed Confirmation',
        6: 'Frozen',
        7: 'Cancelled'
      };
      return statusMap[status] || 'Pending';
    },

    getStatusIcon(status) {
      const iconMap = {
        0: '🕒',
        1: '🕒',
        2: '🕒',
        3: '🔄',
        4: '✅',
        5: '⏳',
        6: '❄️',
        7: '❌'
      };
      return iconMap[status] || '🕒';
    },

    maskText(text) {
      if (!text) return '';
      return text.substring(0, 1) + '***' + text.substring(text.length - 1);
    },
    
    maskBankCard(card) {
      if (!card) return '';
      return '**** **** **** ' + card.substring(card.length - 4);
    },
    
    copyToClipboard(text) {
      uni.setClipboardData({
        data: text,
        success: () => {
          uni.showToast({ title: 'Copied!', icon: 'none' });
        }
      });
    },
    
    previewImage(url) {
      uni.previewImage({
        urls: this.order.payProofUrlArray,
        current: url
      });
    },
    
    formatCountdown(ms) {
      const seconds = Math.floor(ms / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      return `${hours}h ${minutes % 60}m ${seconds % 60}s remaining`;
    },
    
    formatAmount(amount) {
      if (!amount) return '0.00';
      return (amount / 1).toFixed(2);
    },
    
    formatRatio(ratio) {
      if (!ratio) return '0.00';
      return (ratio * 100).toFixed(2);
    },
    
    formatTime(time) {
      if (!time) return '';
      return new Date(time).toLocaleString();
    },
    
    isPendingOrder(status) {
      return [0, 1, 2, 3, 5].includes(status);
    },
    
    goBack() {
      uni.navigateBack();
    }
  }
};
</script>

<style lang="scss" scoped>
.order-detail-container {
  padding: 10upx;
  padding-top: 1upx;
  background-color: #f5f5f9;
  min-height: 100vh;
}

.header {
  background: #fff;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  box-shadow: 0 2upx 10upx rgba(0, 0, 0, 0.1);
  
  .left {
    padding-left: 20upx;
    .back-icon {
      font-size: 40upx;
      font-weight: bold;
    }
  }
}

.status-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 16upx;
  padding: 30upx;
  margin-bottom: 20upx;
  box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.05);
  
  &.completed {
    border-left: 8upx solid #52c41a;
  }
  &.cancelled {
    border-left: 8upx solid #999;
  }
  &.pending {
    border-left: 8upx solid #fa8c16;
  }
  
  .status-icon {
    width: 80upx;
    height: 80upx;
    margin-right: 20upx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 50upx;
  }
  
  .status-text {
    flex: 1;
    
    .status {
      display: block;
      font-size: 32upx;
      font-weight: bold;
      margin-bottom: 8upx;
    }
    
    .amount {
      font-size: 28upx;
      color: #666;
    }
  }
}

.section-card {
  background: #fff;
  border-radius: 16upx;
  padding: 30upx;
  margin-bottom: 20upx;
  box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.05);
  
  .section-title {
    font-size: 28upx;
    font-weight: bold;
    margin-bottom: 20upx;
    color: #333;
    border-bottom: 1upx solid #eee;
    padding-bottom: 15upx;
  }
  
  .info-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 15upx;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .label {
      color: #666;
      font-size: 26upx;
    }
    
    .value {
      color: #333;
      font-size: 26upx;
      font-weight: 500;
      
      &.buy {
        color: #007aff;
      }
      
      &.sell {
        color: #ff5a5f;
      }
    }
  }
}

.action-buttons {
  display: flex;
  flex-direction: column;
  margin-top: 30upx;
  
  .action-btn {
    margin-bottom: 20upx;
    height: 80upx;
    border-radius: 12upx;
    font-size: 28upx;
  }
}

.countdown {
  position: absolute;
  right: 30upx;
  color: #fa8c16;
  font-size: 24upx;
  font-weight: bold;
}

.value-container {
  display: flex;
  align-items: center;
  
  .copy-btn {
    margin-left: 15upx;
    color: #007aff;
    font-size: 24upx;
    padding: 4upx 10upx;
    border: 1upx solid #007aff;
    border-radius: 6upx;
  }
}

.proof-images {
  display: flex;
  flex-wrap: wrap;
  margin-top: 10upx;
  
  .proof-image {
    width: 150upx;
    height: 150upx;
    margin-right: 10upx;
    margin-bottom: 10upx;
    border-radius: 8upx;
  }
}

.reason {
  color: #ff4d4f;
  font-size: 26upx;
  line-height: 1.5;
}

.cancel-modal-content {
  padding: 20rpx;
  
  .cancel-tip {
    display: block;
    margin-bottom: 20rpx;
    font-size: 28rpx;
    color: #666;
  }
  
  .modal-buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 30rpx;
    
    button {
      flex: 1;
      height: 80rpx;
      border-radius: 8rpx;
      font-size: 28rpx;
    }
    
    .btn-submit {
      background-color: #f56c6c;
      color: white;
      margin-right: 15rpx;
    }
    
    .btn-cancel {
      background-color: #f5f5f5;
      color: #666;
    }
  }
}
.u-input {
  margin-top: 20rpx;
  border-radius: 12rpx;
  padding: 16rpx;
  background-color: #f5f5f5;
}
</style>