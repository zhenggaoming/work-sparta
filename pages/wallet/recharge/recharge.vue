<template>
  <view class="container">
    <!-- 头部 -->
    <view class="header">
      <view class="header-left" @click="back">
        <uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
      </view>
      <view class="header-title">Recharge Center</view>
      <view class="header-right" @click="showPopup">
        <uni-icons type="more" size="24" color="#333"></uni-icons>
      </view>
    </view>

    <!-- 弹出菜单 -->
    <uni-popup ref="popup" type="bottom" :mask-click="true">
      <view class="popup-content">
        <view class="popup-item" @click="navigateTo('/pages/wallet/recharge/recharge_record')">
          Recharge Record
        </view>
      </view>
    </uni-popup>

    <!-- 钱包信息 -->
    <view class="wallet-info">
      <view class="wallet-item">
        <text class="label">Points Balance</text>
        <text class="value">{{ userdata.balance || "0.00" }}</text>
      </view>
      <view class="wallet-item">
        <text class="label">Recharge Method</text>
        <text class="value">TRC20</text>
      </view>
      <view class="wallet-item">
        <text class="label">Exchange Rate</text>
        <text class="value">1 USDT = {{ exchangeRate }} Points</text>
      </view>
    </view>

    <!-- 充值金额输入 -->
    <view class="recharge-amount">
      <text class="title">Recharge Amount</text>
      <input
        type="number"
        v-model="value"
        placeholder="Please enter the recharge amount"
        placeholder-class="placeholder"
        maxlength="6"
        @input="calculatePoints"
      />
      <text class="hint">Only TRC20 recharge is supported</text>
    </view>

    <!-- 快捷金额选择 -->
    <view class="quick-amount">
      <button
        v-for="(item, index) in monto"
        :key="index"
        :class="['amount-btn', { active: mindex === index }]"
        @click="selectAmount(item.val, index)"
      >
        {{ item.val }} USDT
      </button>
    </view>

    <!-- 积分展示 -->
    <view class="points-info">
      <text class="label">You will receive:</text>
      <text class="value">{{ points }} Points</text>
    </view>

    <!-- USDT 地址 -->
    <view class="usdt-address">
      <text class="label">USDT Address:</text>
      <view class="address-container">
        <text class="address">{{ userdata.transAddress }}</text>
      </view>
      <button class="copy-btn" @click="copyAddress">Copy Address</button>
    </view>

    <!-- 充值完成按钮 -->
    <button class="confirm-btn" @click="reload">Recharge Completed</button>
  </view>
</template>

<script>
import { user_getUserDetail, getExchangeRate } from "@/common/api.js"; // 引入获取兑换比例的接口
import uniIcons from "@/components/uni-icons/uni-icons.vue";
import uniPopup from "@/components/uni-popup/uni-popup.vue";

export default {
  components: {
    uniIcons,
    uniPopup,
  },
  data() {
    return {
      value: "", // 充值金额
      monto: [
        { val: 100, index: 0 },
        { val: 200, index: 1 },
        { val: 500, index: 2 },
      ],
      mindex: null, // 选中的快捷金额索引
      userdata: {
        transAddress: "", // USDT 地址
        balance: "", // 钱包余额
      },
      exchangeRate: 0, // 兑换汇率，初始为 0
      points: 0, // 用户将获得的积分
    };
  },
  onLoad() {
    this.fetchUserDetail(); // 加载用户数据
    this.fetchExchangeRate(); // 加载兑换比例
  },
  methods: {
    // 获取用户详情
    async fetchUserDetail() {
      try {
        const res = await user_getUserDetail();
        if (res.data.code === 200) {
          this.userdata = res.data.data;
        }
      } catch (error) {
        console.error("Failed to fetch user details:", error);
      }
    },

    // 获取兑换比例
    async fetchExchangeRate() {
      try {
        const res = await getExchangeRate(); // 调用接口获取兑换比例
        if (res.data.code === 200) {
          this.exchangeRate = res.data.data.userSellRate; // 更新兑换比例
        }
      } catch (error) {
        console.error("Failed to fetch exchange rate:", error);
      }
    },

    // 返回上一页
    back() {
      uni.navigateBack();
    },

    // 显示弹出菜单
    showPopup() {
      this.$refs.popup.open();
    },

    // 导航到指定页面
    navigateTo(url) {
      uni.navigateTo({ url });
    },

    // 选择快捷金额
    selectAmount(val, index) {
      this.value = val;
      this.mindex = index;
      this.calculatePoints();
    },

    // 复制 USDT 地址
    copyAddress() {
      uni.setClipboardData({
        data: this.userdata.transAddress,
        success: () => {
          uni.showToast({ title: "Copied" });
        },
      });
    },

    // 充值完成
    reload() {
      this.fetchUserDetail(); // 刷新用户数据
      this.value = ""; // 清空输入框
      this.mindex = null; // 重置快捷金额选择
      this.points = 0; // 重置积分
    },

    // 计算积分
    calculatePoints() {
      const usdtAmount = parseFloat(this.value) || 0;
      this.points = usdtAmount * this.exchangeRate; // 根据兑换比例计算积分
    },
  },
};
</script>

<style lang="scss" scoped>
.container {
  padding: 20px;
  background-color: #f5f5f5;
  height: 100vh;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background-color: #fff;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  .header-left,
  .header-right {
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

.wallet-info {
  margin-top: 80px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  .wallet-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 15px;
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

.recharge-amount {
  margin-top: 20px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  .title {
    font-size: 16px;
    font-weight: bold;
    color: #333;
  }
  .input {
    margin-top: 10px;
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 5px;
  }
  .hint {
    font-size: 12px;
    color: #ff0000;
    margin-top: 10px;
  }
}

.quick-amount {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  .amount-btn {
    flex: 1;
    margin: 0 5px;
    height: 40px;
    line-height: 40px;
    text-align: center;
    border: 1px solid #0235db;
    border-radius: 5px;
    color: #0235db;
    background-color: #fff;
    &.active {
      background-color: #0235db;
      color: #fff;
    }
  }
}

.points-info {
  margin-top: 20px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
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

.usdt-address {
  margin-top: 20px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  .label {
    font-size: 14px;
    color: #666;
  }
  .address-container {
    margin-top: 10px;
    .address {
      font-size: 14px;
      color: #333;
      word-break: break-all;
    }
  }
  .copy-btn {
    margin-top: 10px;
    width: 100%;
    height: 40px;
    line-height: 40px;
    text-align: center;
    background-color: #0235db;
    color: #fff;
    border-radius: 5px;
  }
}

.confirm-btn {
  margin-top: 20px;
  width: 100%;
  height: 50px;
  line-height: 50px;
  text-align: center;
  background-color: #0235db;
  color: #fff;
  border-radius: 10px;
}
</style>


