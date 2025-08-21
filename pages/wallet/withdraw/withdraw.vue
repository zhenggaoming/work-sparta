<template>
  <view class="content">
    <!-- 头部 -->
    <view class="header">
      <view class="header-left" @click="back">
        <uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
      </view>
      <view class="header-title">Withdrawal Center</view>
      <view class="header-right" @click="showPopup">
        <uni-icons type="more" size="24" color="#333"></uni-icons>
      </view>
    </view>

    <!-- 弹出菜单 -->
    <uni-popup ref="popup" type="bottom" :mask-click="true">
      <view class="popup-content">
        <view class="popup-item" @click="navigateTo('/pages/wallet/withdraw/withdraw_record')">
          Withdrawal Record
        </view>
      </view>
    </uni-popup>

    <!-- 钱包信息 -->
    <view class="wallet-info">
      <view class="wallet-item">
        <text class="label">Points Balance</text>
        <text class="value">{{ list.balance || "0.00" }} Points</text>
      </view>
      <view class="wallet-item">
        <text class="label">Withdrawal Method</text>
        <text class="value">TRC20</text>
      </view>
      <view class="wallet-item">
        <text class="label">Exchange Rate</text>
        <text class="value">1 USDT = {{ exchangeRate }} Points</text>
      </view>
    </view>

    <!-- 提现金额输入 -->
    <view class="withdrawal-amount">
      <text class="title">Withdrawal Amount</text>
      <u--input
        border="surround"
        type="number"
        v-model="value"
        placeholder="Enter withdrawal amount"
        placeholder-class="placeholder"
        :class="{ 'input-error': amountError }"
      ></u--input>
      <text class="hint" v-if="amountError" style="color: red;">
        Please enter the withdrawal amount
      </text>
      <text class="hint">Minimum withdrawal amount: 100 USDT</text>
    </view>

    <!-- 提现地址输入 -->
    <view class="withdrawal-address">
      <text class="title">Withdrawal Address</text>
      <u--input
        border="surround"
        v-model="value2"
        placeholder="Enter withdrawal address"
        placeholder-class="placeholder"
        :class="{ 'input-error': addressError }"
      ></u--input>
      <text class="hint" v-if="addressError" style="color: red;">
        Please enter the withdrawal address
      </text>
    </view>

    <!-- 地址类型 -->
    <view class="address-type">
      <text class="label">Address Type</text>
      <text class="value">USDT-TRC20</text>
    </view>

	<!-- 费用信息 -->
    <view class="fee-info">
      <view class="fee-item">
        <text class="label">Service Charge</text>
        <text class="value">{{ fee }} USDT</text>
      </view>
      <view class="fee-item">
        <text class="label">Total Deduction</text>
        <text class="value">{{ totalAmount }} USDT</text>
      </view>
      <view class="fee-item">
        <text class="label">Points to Deduct</text>
        <text class="value" :class="{ 'points-error': isPointsInsufficient }">
          {{ pointsToDeduct }} Points
        </text>
      </view>
    </view>

    <!-- 提现按钮 -->
    <button class="withdraw-btn" @click="validateAndShowModal">Withdraw</button>

    <!-- 支付密码弹窗 -->
    <u-modal :show="show" ref="uModal" :showConfirmButton="false" :showCancelButton="false">
      <view class="modal-content">
        <u--input
          placeholder="Enter payment password"
          border="surround"
          v-model="value3"
        ></u--input>
        <view class="modal-buttons">
          <button class="confirm-btn" @click="haveA" :loading="loading" :disabled="loading">
            Confirm
          </button>
          <button class="cancel-btn" @click="cancel">Cancel</button>
        </view>
      </view>
    </u-modal>
  </view>
</template>


<script>
import heade from "@/components/heade.vue";
import { user_getUserDetail, userAccount_userDrawCash, h5userAccountgetUserDrawParam, getExchangeRate } from "@/common/api.js";

export default {
  components: {
    heade,
  },
  data() {
    return {
      value: "", // 提现金额
      value2: "", // 提现地址
      value3: "", // 支付密码
      list: [], // 用户数据
      show: false, // 支付密码弹窗显示
      isshow: false, // 弹出菜单显示
      fee: "0", // 手续费
      totalAmount: "0", // 总扣除金额
      loading: false, // 加载状态
      amountError: false, // 提现金额错误状态
      addressError: false, // 提现地址错误状态
      exchangeRate: 0, // 兑换比例
      pointsToDeduct: 0, // 需要扣除的积分
      isPointsInsufficient: false, // 积分是否不足
    };
  },
  onLoad() {
    this.fetchUserDetail();
    this.fetchFee();
    this.fetchExchangeRate(); // 获取兑换比例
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

    // 获取手续费
    async fetchFee() {
      try {
        const res = await h5userAccountgetUserDrawParam();
        if (res.data.code === 200) {
          this.fee = res.data.data.drawFee;
        }
      } catch (error) {
        console.error("Failed to fetch fee:", error);
      }
    },

    // 获取兑换比例
    async fetchExchangeRate() {
      try {
        const res = await getExchangeRate();
        if (res.data.code === 200) {
          this.exchangeRate = res.data.data.userSellRate; // 更新兑换比例
        }
      } catch (error) {
        console.error("Failed to fetch exchange rate:", error);
      }
    },

    // 提现操作
    async haveA() {
      this.loading = true;
      try {
        const res = await userAccount_userDrawCash({
          amount: this.value * 100,
          payPassword: this.value3,
          payeeAddress: this.value2,
        });
        if (res.data.code === 200) {
          uni.showToast({ title: res.data.message });
          uni.navigateTo({ url: "../withdraw/withdraw_record" });
        }
      } catch (error) {
        console.error("Withdrawal failed:", error);
      } finally {
        this.loading = false;
        this.show = false;
      }
    },

    // 关闭支付密码弹窗
    cancel() {
      this.show = false;
    },

    // 返回上一页
    back() {
      uni.navigateTo({ url: "/pages/wallet/wallet" });
    },

    // 显示弹出菜单
    showPopup() {
      this.$refs.popup.open();
    },

    // 导航到指定页面
    navigateTo(url) {
      uni.navigateTo({ url });
    },

    // 验证输入并显示弹窗
    validateAndShowModal() {
      this.amountError = !this.value;
      this.addressError = !this.value2;

      if (!this.amountError && !this.addressError) {
        if (this.pointsToDeduct > this.list.points) {
          uni.showToast({ title: "Insufficient points", icon: "none" });
          return;
        }
        this.show = true;
      }
    },
  },
  watch: {
    // 监听提现金额变化
    value(val) {
      if (val) {
        this.totalAmount = (parseFloat(val) + parseFloat(this.fee)).toFixed(2); // 计算总扣除金额
        this.pointsToDeduct = val * this.exchangeRate; // 计算需要扣除的积分
        this.isPointsInsufficient = this.pointsToDeduct > this.list.points; // 检查积分是否不足
      } else {
        this.totalAmount = "0.00";
        this.pointsToDeduct = 0;
        this.isPointsInsufficient = false;
      }
    },
  },
};
</script>


<style lang="scss" scoped>
.content {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: 100vh;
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

.withdrawal-amount,
.withdrawal-address {
  margin-top: 20px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  .title {
    font-size: 16px;
    font-weight: bold;
    color: #333;
  }
  .hint {
    font-size: 12px;
    color: #666;
    margin-top: 10px;
  }
  .input-error {
    border-color: red !important;
  }
}

.address-type {
  margin-top: 20px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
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

.fee-info {
  margin-top: 20px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  .fee-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    .label {
      font-size: 14px;
      color: #666;
    }
    .value {
      font-size: 16px;
      font-weight: bold;
      color: #333;
    }
    .points-error {
      color: red;
      font-weight: bold;
    }
  }
}

.withdraw-btn {
  margin-top: 20px;
  width: 100%;
  height: 50px;
  line-height: 50px;
  text-align: center;
  background-color: #1c52ff;
  color: #fff;
  border-radius: 10px;
  font-size: 16px;
  font-weight: bold;
}

.modal-content {
  padding: 20px;
  .modal-buttons {
    margin-top: 20px;
    display: flex;
    justify-content: space-between;
    .confirm-btn,
    .cancel-btn {
      width: 48%;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border-radius: 5px;
      font-size: 14px;
      font-weight: bold;
    }
    .confirm-btn {
      background-color: #1c52ff;
      color: #fff;
    }
    .cancel-btn {
      background-color: #f2f2f2;
      color: #1c52ff;
    }
  }
}
</style>
