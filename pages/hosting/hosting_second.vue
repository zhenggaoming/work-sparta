<template>
  <view class="page">
	<!-- 头部 -->
	<view class="header">
	  <view class="header-left" @click="back">
	    <uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
	  </view>
	  <view class="header-title">Trusteeship</view>
	</view>

    <!-- 主要内容 -->
    <view class="main-content">
      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="btn-add" @click="show = true">Add Trusteeship</button>
        <button class="btn-bank" @click="navto">Add BankCard</button>
      </view>

      <!-- 托管信息 -->
      <view class="trust-info">
        <view class="info-item">
          <text class="label">Trusteeship USDT Amount</text>
          <text class="value">{{ isvalue || "0.00" }} USDT</text>
        </view>
        <view class="info-item">
          <text class="label">May Received Rupee</text>
          <text class="value">≈ {{ monto.succmonto || "0.00" }} ₹</text>
        </view>
      </view>

      <!-- 银行卡信息 -->
      <view class="bank-info">
        <text class="section-title">BankCard Information</text>
        <view class="info-item">
          <text class="label">Account Balance</text>
          <text class="value">{{ list.balance || "0.00" }} USDT</text>
        </view>
        <view class="info-item">
          <text class="label">UPI Address</text>
          <text class="value">{{ account.cardNum || "Not set" }}</text>
        </view>
      </view>

      <!-- 下一步按钮 -->
      <view class="next-step">
        <button class="btn-next" @click="totwo">Next Step</button>
      </view>
    </view>

    <!-- 添加托管弹窗 -->
    <u-modal :show="show" @close="show = false" :showConfirmButton="false" :showCancelButton="false">
      <view class="modal-content">
        <text class="modal-title">Trusteeship USDT</text>
        <u--input
          placeholder="Enter USDT amount"
          border="surround"
          type="number"
          v-model="value"
          @input="getval"
        ></u--input>
        <view class="quick-amount">
          <button
            v-for="(item, index) in num"
            :key="index"
            :class="['amount-btn', { active: mindex === index }]"
            @click="change(item.index)"
          >
            {{ item.val }}
          </button>
        </view>
        <view class="rate-info">
          <text>Rate (USDT/INR):</text>
          <text>≈ {{ rate.buyRatio || "0.00" }}</text>
        </view>
        <view class="rate-info">
          <text>Receivable Amount:</text>
          <text>≈ {{ monto.succmonto || "0.00" }} ₹</text>
        </view>
        <view class="modal-buttons">
          <button class="btn-submit" @click="haveM">Submit</button>
          <button class="btn-cancel" @click="show = false">Cancel</button>
        </view>
      </view>
    </u-modal>

    <!-- 确认托管弹窗 -->
    <u-modal :show="flag" @close="flag = false" :showConfirmButton="false" :showCancelButton="false">
      <view class="modal-content">
        <text class="modal-title">Confirm Trusteeship</text>
        <u--input
          placeholder="Enter payment password"
          password
          border="surround"
          v-model="password"
        ></u--input>
        <view class="tips">
          <p>Tips:</p>
          After trusteeship, please pay attention to your bank account in real
          time. Once you receive the payment, please upload the collection voucher
          as soon as possible. If you don't confirm within the time limit, it will
          be confirmed automatically, and your credit will be affected.
        </view>
        <view class="modal-buttons">
          <button class="btn-submit" @click="sub">Submit</button>
          <button class="btn-cancel" @click="flag = false">Cancel</button>
        </view>
      </view>
    </u-modal>
  </view>
</template>

<script>
import {
  user_getUserDetail,
  trust_getAddTrustParam,
  trust_addTrust,
} from "@/common/api.js";
import heade from "@/components/heade.vue";

export default {
  components: {
    heade,
  },
  data() {
    return {
      list: {},
      show: false,
      value: "",
      flag: false,
      isvalue: "0",
      monto: {
        succmonto: "0",
      },
      password: "",
      num: [
        { val: 50, index: 0 },
        { val: 100, index: 1 },
        { val: 200, index: 2 },
        { val: 300, index: 3 },
      ],
      account: "",
      mindex: "",
      rate: {},
      loading: false,
    };
  },
  async onLoad(options) {
    await user_getUserDetail().then((res) => {
      if (res.data.code == 200) {
        this.list = res.data.data;
      }
    });
    await trust_getAddTrustParam(3).then((res) => {
      if (res.data.code == 200) {
        this.rate = res.data.data;
      }
    });
    if (uni.getStorageSync("account")) {
      this.account = JSON.parse(uni.getStorageSync("account"));
    }
  },
  methods: {
    back() {
      uni.switchTab({
        url: "/pages/index/index",
      });
    },
    navto() {
      uni.navigateTo({
        url: "/pages/bank/bank_manage?tg=tg&monto=${this.value}",
      });
    },
    getval(val) {
      this.isvalue = val;
      this.monto.succmonto =
        ((this.rate.buyRatio * 100).toFixed(0) * val) / 100;
    },
    change(index) {
      this.num.forEach((item) => {
        if (item.index === index) {
          this.value = item.val;
          this.mindex = index; // 更新当前选中的按钮索引
          this.getval(item.val); // 调用 getval 方法更新 Receivable Amount
        }
      });
    },
    haveM() {
      if (this.value > this.list.balance) {
        uni.showToast({
          title: "Insufficient balance",
          icon: "none",
        });
        return;
      }
      this.show = false;
      this.flag = true;
    },
    sub() {
      if (!this.password) {
        uni.showToast({
          title: "Please enter payment password",
          icon: "none",
        });
        return;
      }
      this.loading = true;
      trust_addTrust({
        bankId: this.account.id,
        password: this.password,
        trustAmount: this.value * 100,
      })
        .then((res) => {
          if (res.data.code == 200) {
            uni.showToast({
              title: res.data.message,
              icon: "none",
            });
            setTimeout(() => {
              uni.switchTab({
                url: "/pages/index/index",
              });
            }, 1000);
            uni.removeStorageSync("account");
          }
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    totwo() {
      if (!this.value) {
        uni.showToast({
          title: "Please enter USDT amount",
          icon: "none",
        });
        return;
      }
      if (!this.account) {
        uni.showToast({
          title: "Please select a bank account",
          icon: "none",
        });
        return;
      }
      this.flag = true;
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

.main-content {
  margin-top: 80px;
  padding: 20px;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  .btn-add,
  .btn-bank {
    width: 48%;
    height: 50px;
    line-height: 50px;
    text-align: center;
    border-radius: 10px;
    font-size: 16px;
    font-weight: bold;
  }
  .btn-add {
    background-color: #1c52ff;
    color: #fff;
  }
  .btn-bank {
    background-color: #fff;
    border: 1px solid #1c52ff;
    color: #1c52ff;
  }
}

.trust-info,
.bank-info {
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  .info-item {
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

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 15px;
}

.next-step {
  margin-top: 20px;
  .btn-next {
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
}

.modal-content {
  padding: 20px;
  .modal-title {
    font-size: 18px;
    font-weight: bold;
    color: #333;
    margin-bottom: 20px;
    text-align: center;
  }
  .quick-amount {
    display: flex;
    justify-content: space-between;
    margin: 20px 0;
    .amount-btn {
      width: 23%;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 14px;
      color: #333;
      &.active {
        background-color: #1c52ff;
        color: #fff;
      }
    }
  }
  .rate-info {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 14px;
    color: #666;
  }
  .modal-buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    .btn-submit,
    .btn-cancel {
      width: 48%;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border-radius: 5px;
      font-size: 14px;
      font-weight: bold;
    }
    .btn-submit {
      background-color: #1c52ff;
      color: #fff;
    }
    .btn-cancel {
      background-color: #f2f2f2;
      color: #1c52ff;
    }
  }
}

.tips {
  font-size: 12px;
  color: #999;
  margin-top: 20px;
  p {
    font-weight: bold;
    color: #333;
  }
}
</style>
