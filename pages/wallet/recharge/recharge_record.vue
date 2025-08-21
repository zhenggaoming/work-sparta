<template>
  <view class="page">
    <!-- 头部 -->
    <view class="header">
      <view class="header-left" @click="back">
        <uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
      </view>
      <view class="header-title">Recharge Record</view>
    </view>

    <!-- 充值记录列表 -->
    <view class="record-list">
      <block v-for="(item, index) in listData" :key="index">
        <view class="record-item">
          <view class="record-item-top">
            <text class="amount">Recharge Amount: {{ item.amount }} USDT</text>
          </view>
          <view class="record-item-middle">
<!--            <text class="points">Points Received: <text class="highlight">{{ item.pointsReceived }}</text></text -->
            <text class="points">Points Received: <text class="highlight"> +500</text></text>

          </view>
          <view class="record-item-middle">
            <text class="rate">Recharge Rate: {{ item.exchangeRate }} USDT = 1 Point</text>
          </view>
          <view class="record-item-middle">
            <text class="available-points">Available Points: {{ item.availablePoints }}</text>
          </view>
          <view class="record-item-bottom">
            <text class="time">Recharge Time: {{ formatTime(item.createTime) }}</text>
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
    </view>
  </view>
</template>


<script>
import uniLoadMore from "@/components/uni-load-more/uni-load-more.vue";
import { userAccount_userAccountHistoryPage } from "@/common/api.js";
import { formatTime } from "@/common/util.js";

export default {
  components: {
    uniLoadMore,
  },
  data() {
    return {
      listData: [],
      pageNo: 1,
      pageSize: 10,
      status: "more",
      contentText: {
        contentdown: "Pull up to load more",
        contentrefresh: "Loading...",
        contentnomore: "No more data",
      },
    };
  },
  onLoad() {
    this.getList();
  },
  methods: {
    async getList() {
      try {
        const res = await userAccount_userAccountHistoryPage({
          fundType: 3,
          pageNo: this.pageNo,
          pageSize: this.pageSize,
        });
        if (res.data.code === 200) {
          if (res.data.data.records.length === 0) {
            uni.showToast({ title: "No more data", icon: "none" });
            this.status = "noMore";
          } else {
            this.listData = this.pageNo === 1 ? res.data.data.records : this.listData.concat(res.data.data.records);
            this.status = "more";
          }
        }
      } catch (error) {
        console.error("Failed to fetch recharge records:", error);
      }
    },
    back() {
      uni.navigateTo({ url: "/pages/wallet/recharge/recharge" });
    },
    formatTime(time) {
      return formatTime(time);
    },
  },
};
</script>


<style lang="scss" scoped>
.page {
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

.record-list {
  margin-top: 80px;
  padding: 20px;
  .record-item {
    background-color: #fff;
    border-radius: 10px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    .record-item-top,
    .record-item-middle,
    .record-item-bottom {
      margin-bottom: 10px;
    }
    .amount, .rate, .available-points, .time {
      font-size: 16px;
      color: #333;
    }
    .points {
      font-size: 16px;
      color: #333;
    }
    .highlight {
      font-weight: bold;
      color: red;
    }
  }
}

.load-more {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #666;
}
</style>
