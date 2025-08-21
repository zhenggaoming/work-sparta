<template>
  <view class="page">
    <!-- 头部 -->
    <heade class="header">
      <view class="left" slot="left">
        <image src="../../static/retrun.png" @click="back" mode=""></image>
      </view>
      <view class="center" slot="center">Trusteeship Details</view>
      <view class="right" slot="right"></view>
    </heade>

    <!-- 主要内容 -->
    <view class="content">
      <!-- 托管信息 -->
      <view class="trust-info">
        <view class="info-item">
          <text class="label">Exchange USDT Amount:</text>
          <text class="value">{{ list.trustAmount }}</text>
        </view>
        <view class="info-item">
          <text class="label">Remaining USDT Amount:</text>
          <text class="value">{{ list.trustSurplusAmount }}</text>
        </view>
        <view class="info-item">
          <text class="label">Exchange Rate:</text>
          <text class="value">{{ list.ratio }}</text>
        </view>
        <view class="info-item">
          <text class="label">Creation Time:</text>
          <text class="value">{{ list.createTime }}</text>
        </view>
      </view>

      <!-- 订单列表 -->
      <view class="order-list">
        <block v-for="(item, index) in list.orders" :key="index">
          <view class="order-card" @click="toorder(index)">
            <view class="order-header">
              <text class="order-id">Order ID: {{ item.payOrderId }}</text>
              <text class="order-status" :style="{ color: getStatusColor(item.status) }">
                {{ item.statusA }}
              </text>
            </view>
            <view class="order-details">
              <view class="detail-item">
                <text class="label">Sell USDT Amount:</text>
                <text class="value">{{ item.amount }}</text>
              </view>
              <view class="detail-item">
                <text class="label">Receivable INR Amount (₹):</text>
                <text class="value">{{ item.actualLocalAmount }}</text>
              </view>
              <view class="detail-item">
                <text class="label">Rate:</text>
                <text class="value">{{ item.userRatio }}</text>
              </view>
              <view class="detail-item">
                <text class="label">Time:</text>
                <text class="value">{{ item.createTime }}</text>
              </view>
            </view>
            <view class="order-footer">
              <text class="details-link">Details ></text>
            </view>
          </view>
        </block>
      </view>

      <!-- 取消托管按钮 -->
      <view class="cancel-btn" @click="cancel">
        <text>Cancel Trusteeship</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <u-loading-page :loading="isloading"></u-loading-page>
  </view>
</template>

<script>
import heade from "@/components/heade.vue";
import { trust_userTrustRecordDetail, trust_cancelTrustRecord } from "@/common/api.js";

export default {
  components: {
    heade,
  },
  data() {
    return {
      id: "",
      list: [],
      isloading: false,
      pageNo: 1,
      pageSize: 10,
    };
  },
  async onLoad(options) {
    this.id = options.id;
    this.isloading = true;
    this.getList();
  },
  methods: {
    back() {
      uni.switchTab({
        url: `../index`,
      });
    },
    toorder(index) {
      uni.navigateTo({
        url: `/pages/user/orderrw/orderinfo?id=${this.list.orders[index].payOrderId}&type=tg`,
      });
    },
    async getList() {
      const res = await trust_userTrustRecordDetail(this.id);
      if (res.data.code === 200) {
        this.list = res.data.data;
        if (this.list.orders) {
          this.list.orders.forEach((item) => {
            item.statusA = this.getStatusText(item.status);
          });
        }
        this.isloading = false;
      }
    },
    getStatusText(status) {
      switch (status) {
        case 1:
          return "Waiting for Payment";
        case 2:
          return "Waiting for Confirmation";
        case 3:
          return "In Payment";
        case 4:
          return "Completed";
        case 5:
          return "Deferred Confirmation";
        case 6:
          return "Frozen";
        case 7:
          return "Cancelled";
        default:
          return "Unknown";
      }
    },
    getStatusColor(status) {
      switch (status) {
        case 1:
          return "#FFA500"; // Orange for pending
        case 2:
          return "#008800"; // Green for in progress
        case 4:
          return "#008800"; // Green for completed
        case 7:
          return "#FF0000"; // Red for cancelled
        default:
          return "#333333"; // Default color
      }
    },
    cancel() {
      trust_cancelTrustRecord(this.id).then((res) => {
        if (res.data.code === 200) {
          uni.showToast({
            title: "Cancelled Successfully",
            icon: "none",
            success: () => {
              uni.switchTab({
                url: "../index",
              });
            },
          });
        }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.page {
  background-color: #f5f5f7;
  min-height: 100vh;
}

.header {
  background-color: #fff;
  padding: 20px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  .left image {
    width: 16px;
    height: 16px;
  }

  .center {
    font-size: 18px;
    font-weight: bold;
    color: #333;
  }
}

.content {
  padding: 20px;
  margin-top: 80px;
}

.trust-info {
  background-color: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  .info-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;

    .label {
      font-size: 14px;
      color: #666;
    }

    .value {
      font-size: 16px;
      font-weight: bold;
      color: #333;
    }
  }
}

.order-list {
  .order-card {
    background-color: #fff;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .order-id {
        font-size: 14px;
        color: #333;
      }

      .order-status {
        font-size: 14px;
        font-weight: bold;
      }
    }

    .order-details {
      .detail-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 12px;

        .label {
          font-size: 14px;
          color: #666;
        }

        .value {
          font-size: 14px;
          color: #333;
        }
      }
    }

    .order-footer {
      text-align: right;
      margin-top: 16px;

      .details-link {
        font-size: 14px;
        color: #007aff;
        cursor: pointer;
      }
    }
  }
}

.cancel-btn {
  background-color: #ff4d4f;
  color: #fff;
  text-align: center;
  padding: 16px;
  border-radius: 12px;
  margin-top: 20px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>