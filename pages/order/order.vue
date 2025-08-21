<template>
  <view class="index-main">
    <!-- 左右 Tab 切换 -->
    <view class="tab-bar">
      <view
        class="tab-item"
        :class="{ active: currentTab === 'buy' }"
        @tap="switchTab('buy')">
        <!-- Buy Order -->
		Payment Tasks
      </view>
      <view
        class="tab-item"
        :class="{ active: currentTab === 'sell' }"
        @tap="switchTab('sell')">
        <!-- Sell Order -->
		Collection tasks
      </view>
    </view>

    <!-- 状态筛选下拉菜单 -->
    <view class="filter-bar">
      <picker mode="selector" :range="statusOptions" @change="onStatusChange">
        <view class="filter-dropdown">
          <text>{{ selectedStatus }}</text>
          <view class="dropdown-icon">
            <text class="arrow">▼</text>
          </view>
        </view>
      </picker>
    </view>

    <!-- 订单列表 -->
    <view class="content animated fadeIn fast">
      <view class="search-con">
        <view class="search-list">
          <block v-for="(item, index) in filteredList" :key="index">
            <view class="order-card" :class="item.type"  @tap="navToDetail(item.payOrderId)">
              <!-- 订单类型标识 -->
              <view class="order-type" :class="item.type">
                {{ item.type === 'sell' ? 'Sell' : 'Buy' }}
              </view>

              <!-- 订单ID和状态 -->
              <view class="order-header">
                <view class="order-id">Order ID: {{ item.payOrderId }}</view>
                <view class="order-status" :class="getStatusClass(item.status)">
                  {{ getStatusText(item.status) }}
                </view>
              </view>

              <!-- 金额和汇率 -->
              <view class="order-body">
                <view class="amount">
                  <text>Payout Order Amount:</text>
                  <!-- <text class="value">{{ formatAmount(item.amount) }}</text> -->
				  <text class="value">2000 INR</text>
                </view>
                <view class="amount">
                  <text>Receivable Points:</text>
<!--                  <text class="value">{{ formatAmount(item.actualLocalAmount) }}</text -->
                  <text class="value">20 Points</text>
                </view>
                <view class="rate">
                  <text>Rate:</text>
                  <!-- <text class="value">{{ formatRatio(item.userRatio) }}%</text> -->
				  <text class="value">3%</text>
                </view>
              </view>

              <!-- 时间和详情 -->
              <view class="order-footer">
                <view class="time">{{ formatTime(item.createTime) }}</view>
                <view class="details">Details ></view>
              </view>
            </view>
          </block>
        </view>
      </view>

      <!-- 加载更多 -->
      <uni-load-more :status="loadStatus"></uni-load-more>
    </view>
  </view>
</template>

<script>
import { order_userOrderPage } from "@/common/api.js";
import uniLoadMore from "@/components/uni-load-more/uni-load-more.vue";

export default {
  components: {
    uniLoadMore
  },
  data() {
    return {
      listData: [], // 订单数据
      currentTab: 'buy', // 当前 Tab（buy/sell）
      selectedStatus: 'All Status', // 当前选中的状态
      statusOptions: ['All Status', 'Completed', 'Cancelled', 'Pending'], // 状态筛选选项
      pageNo: 1,
      pageSize: 10,
      loadStatus: 'more', // 加载状态：more/loading/noMore
      statusMap: {
        'Completed': [4], // 已完成
        'Cancelled': [7], // 已取消
        'Pending': [0, 1, 2, 3, 5, 6] // 待接单、待打款、待确认、支付中、延期确认、已冻结
      }
    };
  },
  computed: {
    // 根据当前 Tab 和状态筛选订单列表
    filteredList() {
      return this.listData.map(item => ({
        ...item,
        type: item.goodsType === 1 ? 'buy' : 'sell',
        statusA: this.getStatusText(item.status)
      }));
    }
  },
  onLoad() {
    this.loadData();
  },
  onReachBottom() {
    if (this.loadStatus === 'more') {
      this.pageNo++;
      this.loadData();
    }
  },
  onPullDownRefresh() {
    this.pageNo = 1;
    this.listData = [];
    this.loadData(true);
  },
  methods: {
    // 加载订单数据
    async loadData(isRefresh = false) {
      this.loadStatus = 'loading';
      try {
        const params = {
          pageNo: this.pageNo,
          pageSize: this.pageSize,
          goodsType: this.currentTab === 'buy' ? 1 : 2
        };

        // 添加状态筛选条件
        if (this.selectedStatus !== 'All Status') {
          params.listStatus = this.statusMap[this.selectedStatus];
        }

        const res = await order_userOrderPage(params);
        
        if (res.data.code === 200) {
          const newData = res.data.data.records || [];
          
          if (isRefresh) {
            this.listData = newData;
          } else {
            this.listData = [...this.listData, ...newData];
          }

          // 更新加载状态
          this.loadStatus = newData.length < this.pageSize ? 'noMore' : 'more';
        } else {
          uni.showToast({
            title: res.data.msg || 'Failed to load data',
            icon: 'none'
          });
          this.loadStatus = 'more';
        }
      } catch (error) {
        console.error('Error loading orders:', error);
        uni.showToast({
          title: 'Network error',
          icon: 'none'
        });
        this.loadStatus = 'more';
      } finally {
        if (isRefresh) {
          uni.stopPullDownRefresh();
        }
      }
    },

    // 切换 Tab
    switchTab(tab) {
      this.currentTab = tab;
      this.selectedStatus = 'All Status';
      this.pageNo = 1;
      this.listData = [];
      this.loadData();
    },

    // 状态筛选变化
    onStatusChange(e) {
      const index = e.detail.value;
      this.selectedStatus = this.statusOptions[index];
      this.pageNo = 1;
      this.listData = [];
      this.loadData();
    },

    // 获取状态文本
    getStatusText(status) {
      const statusMap = {
        0: 'Pending',
        1: 'Pending',
        2: 'Pending',
        3: 'Pending',
        4: 'Completed',
        5: 'Pending',
        6: 'Pending',
        7: 'Cancelled'
      };
      return statusMap[status] || 'Pending';
    },

    // 获取状态类名
    getStatusClass(status) {
      if (status === 4) return 'completed';
      if (status === 7) return 'cancelled';
      return 'pending';
    },

    // 格式化金额（分转元）
    formatAmount(amount) {
      if (!amount) return '0.00';
      return (amount / 100).toFixed(2);
    },

    // 格式化汇率
    formatRatio(ratio) {
      if (!ratio) return '0.00';
      return (ratio / 100).toFixed(2);
    },

    // 格式化时间
    formatTime(time) {
      if (!time) return '';
      return new Date(time).toLocaleString();
    },

	navToDetail(orderId) {
		uni.navigateTo({
		  url: `/pages/order/detail?id=${orderId}`
		});
	  }
  }
};
</script>

<style lang="scss" scoped>
/* 原有样式保持不变 */
.tab-bar {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20upx;
  background-color: #f5f5f9;
  border-radius: 50upx;
  padding: 10upx;
  .tab-item {
    flex: 1;
    text-align: center;
    padding: 15upx 0;
    font-size: 28upx;
    color: #666;
    border-radius: 50upx;
    transition: background-color 0.3s, color 0.3s;
    &.active {
      background-color: #007aff;
      color: #fff;
      font-weight: bold;
    }
  }
}

.filter-bar {
  padding: 10upx 20upx;
  .filter-dropdown {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15upx 20upx;
    border: 1upx solid #ddd;
    border-radius: 50upx;
    background-color: #fff;
    box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);
    .dropdown-icon {
      display: flex;
      align-items: center;
      .arrow {
        font-size: 24upx;
        color: #666;
        transition: transform 0.3s;
      }
    }
    &:active {
      .arrow {
        transform: rotate(180deg);
      }
    }
  }
}

.order-card {
  background: #fff;
  border-radius: 16upx;
  margin-bottom: 20upx;
  padding: 20upx;
  box-shadow: 0 0 20upx rgba(0, 0, 0, 0.08);

  .order-type {
    font-size: 24upx;
    font-weight: bold;
    margin-bottom: 10upx;
    &.sell { color: #ff5a5f; }
    &.buy { color: #007aff; }
  }

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20upx;
    .order-status {
      padding: 5upx 10upx;
      border-radius: 10upx;
      font-size: 24upx;
      &.completed { background: #e6f7e6; color: #52c41a; }
      &.cancelled { background: #f5f5f5; color: #999; }
      &.pending { background: #fff7e6; color: #fa8c16; }
    }
  }

  .order-body {
    .amount, .rate {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10upx;
      .value {
        font-size: 28upx;
        font-weight: bold;
        color: #262626;
      }
    }
  }

  .order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 20upx;
    .time { font-size: 20upx; color: #999; }
    .details { color: #007aff; }
  }
}
</style>