<template>
  <view class="page">
    <!-- 头部 -->
    <view class="header">
      <view class="header-left" @click="back">
        <uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
      </view>
      <view class="header-title">Withdrawal Record</view>
    </view>

    <!-- 选项卡 -->
    <view class="tab-container">
      <swiper-tab-head
        :tabBars="tabBars"
        :tabIndex="tabIndex"
        @tabtap="tabtap"
      ></swiper-tab-head>
    </view>

    <!-- 提现记录列表 -->
    <view class="record-list">
      <block v-for="(item, index) in listData" :key="index">
        <!-- 其他部分保持不变 -->
         <view class="record-item" :class="getStatusClass(item.settStatus)">
           <view class="status-badge" :class="getStatusClass(item.settStatus)">{{ item.settStatusA }}</view>
           
           <view class="record-row first-row">
             <text class="label">Withdrawal Amount:</text>
             <text class="value amount">{{ item.settAmount }} USDT</text>
           </view>
          
          <view class="record-row">
            <text class="label">Deduction Points:</text>
            <text class="value">{{ item.deductPoints || '0' }}</text>
          </view>
          
          <view class="record-row">
            <text class="label">Withdrawal Address:</text>
            <text class="value address">{{ item.payeeAddress }}</text>
          </view>
          
          <view class="record-row">
            <text class="label">Exchange Rate:</text>
            <text class="value">{{ item.exchangeRate || '1.0' }}</text>
          </view>
          
          <view class="record-row">
            <text class="label">Handling Fee:</text>
            <text class="value">{{ item.settFee }} USDT</text>
          </view>
          
          <view class="record-row">
            <text class="label">Application Time:</text>
            <text class="value">{{ formatTime(item.createTime) }}</text>
          </view>
          
          <!-- 通过时间 -->
          <view class="record-row" v-if="item.settStatus === 5">
            <text class="label">Approval Time:</text>
            <text class="value">{{ formatTime(item.approveTime) }}</text>
          </view>
          
          <!-- 拒绝时间和原因 -->
          <view class="record-row" v-if="[3, 6].includes(item.settStatus)">
            <text class="label">Rejection Time:</text>
            <text class="value">{{ formatTime(item.rejectTime) }}</text>
          </view>
          <view class="record-row" v-if="[3, 6].includes(item.settStatus)">
            <text class="label">Rejection Reason:</text>
            <text class="value reason">{{ item.rejectReason || 'No reason provided' }}</text>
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
        <image src="/static/images/empty-wallet.png" mode="aspectFit"></image>
        <text class="empty-text">No withdrawal records yet</text>
      </view>
    </view>
  </view>
</template>


<script>
import { userAccount_settRecordPage } from "@/common/api.js";
import swiperTabHead from "components/user/swiper-tab-head.vue";
import heade from "@/components/heade.vue";
import { formatTime } from "@/common/util.js"; // 假设有一个格式化时间的工具函数

export default {
  components: {
    swiperTabHead,
    heade,
  },
  data() {
    return {
      listData: [], // 提现记录列表
      pageSize: 10, // 每页条数
      pageNo: 1, // 当前页码
      tabBars: [
        { name: "All", id: [] },
        { name: "Under Review", id: [1, 2, 4] },
        { name: "Success", id: [5] },
        { name: "Failed", id: [3, 6] },
      ],
      tabIndex: 0, // 当前选中的选项卡索引
      status: "more", // 加载状态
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
  onShow() {
    this.pageNo = 1;
  },
  methods: {
    // 获取提现记录列表
    async getList() {
      try {
        const res = await userAccount_settRecordPage({
          pageSize: this.pageSize,
          pageNo: this.pageNo,
          status: this.tabBars[this.tabIndex].id,
        });
        if (res.data.code === 200) {
          if (res.data.data.records.length === 0) {
            uni.showToast({
              title: "No more data",
              icon: "none",
            });
            this.status = "noMore";
          } else {
            if (this.pageNo === 1) {
              this.listData = res.data.data.records;
            } else {
              this.listData = this.listData.concat(res.data.data.records);
            }
            this.status = "more";
          }

          // 设置状态文本
          this.listData.forEach((item) => {
            if ([1, 2, 4].includes(item.settStatus)) {
              item.settStatusA = "Under Review";
            } else if (item.settStatus === 5) {
              item.settStatusA = "Success";
            } else if ([3, 6].includes(item.settStatus)) {
              item.settStatusA = "Failed";
            }
          });
        }
      } catch (error) {
        console.error("Failed to fetch withdrawal records:", error);
      }
    },

    // 返回上一页
    back() {
      uni.navigateTo({
        url: "/pages/wallet/withdraw/withdraw",
      });
    },

    // 下拉刷新
    onPullDownRefresh() {
      setTimeout(() => {
        uni.stopPullDownRefresh();
        this.pageNo = 1;
        this.listData = [];
        this.getList();
      }, 500);
    },

    // 上拉加载更多
    onReachBottom() {
      if (this.status === "noMore") return;
      uni.showNavigationBarLoading();
      setTimeout(() => {
        this.pageNo++;
        this.getList();
        uni.hideNavigationBarLoading();
      }, 500);
    },

    // 切换选项卡
    tabtap(index) {
      this.tabIndex = index;
      this.listData = [];
      this.pageNo = 1;
      this.getList();
    },

    // 格式化时间
    formatTime(time) {
      return formatTime(time); // 使用工具函数格式化时间
    },
	
	  getStatusClass(status) {
		if ([1, 2, 4].includes(status)) return 'status-pending';
		if (status === 5) return 'status-success';
		if ([3, 6].includes(status)) return 'status-failed';
		return '';
	  }
  },
};
</script>

<style lang="scss" scoped>
.page {
  margin-top: 50px;
  background-color: #f8f9fa;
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
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  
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

.tab-container {
  background-color: #fff;
  padding: 10px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 70px;
  z-index: 99;
}

.record-list {
  padding: 15px;
  
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 50px 0;
    
    image {
      width: 120px;
      height: 120px;
      opacity: 0.6;
      margin-bottom: 20px;
    }
    
    .empty-text {
      font-size: 14px;
      color: #999;
    }
  }
  
.record-item {
  background-color: #fff;
  border-radius: 12px;
  padding: 20px;
  padding-top: 40px; /* 为状态标签留出空间 */
  margin-bottom: 15px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  border-left: 4px solid #3498db;
  
  &.status-pending {
    border-left-color: #f39c12;
  }
  
  &.status-success {
    border-left-color: #2ecc71;
  }
  
  &.status-failed {
    border-left-color: #e74c3c;
  }
  
  .status-badge {
    position: absolute;
    top: 15px;
    right: 15px;
    padding: 5px 12px;
    border-radius: 15px;
    font-size: 12px;
    font-weight: bold;
    color: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    
    &.status-pending {
      background-color: #f39c12;
    }
    
    &.status-success {
      background-color: #2ecc71;
    }
    
    &.status-failed {
      background-color: #e74c3c;
    }
  }
  
  .first-row {
    margin-top: 5px;
  }
  
  .amount {
    font-weight: bold;
    font-size: 16px;
    color: #333;
  }
  
  .record-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 14px;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .label {
      color: #666;
      min-width: 120px;
    }
    
    .value {
      color: #333;
      text-align: right;
      flex: 1;
      padding-left: 10px;
      
      &.address {
        word-break: break-all;
        font-family: monospace;
      }
      
      &.reason {
        color: #e74c3c;
        font-weight: 500;
      }
    }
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