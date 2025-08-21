<template>
  <view class="account">
	  
    <!-- 头部 -->
    <view class="header">
      <view class="header-left" @click="back">
        <uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
      </view>
      <view class="header-title">Add UPI Address</view>
    </view>

    <!-- 主要内容 -->
    <view class="account-content">
      <!-- UPI 地址输入 -->
      <view class="input-group">
        <text class="input-label">UPI Address</text>
        <u--input
          placeholder="Enter UPI address"
          border="none"
          v-model="toaccount"
          class="input-field"
          :class="{ 'input-error': toaccountError }"
        ></u--input>
        <text class="error-message" v-if="toaccountError">{{ toaccountError }}</text>
      </view>

      <!-- 确认 UPI 地址输入 -->
      <view class="input-group">
        <text class="input-label">Confirm UPI Address</text>
        <u--input
          placeholder="Confirm UPI address"
          border="none"
          v-model="toaccount2"
          class="input-field"
          :class="{ 'input-error': toaccount2Error }"
        ></u--input>
        <text class="error-message" v-if="toaccount2Error">{{ toaccount2Error }}</text>
      </view>

      <!-- 备注输入 -->
      <view class="input-group">
        <text class="input-label">Remarks (Optional)</text>
        <u--input
          placeholder="Enter remarks (max 20 characters)"
          border="none"
          v-model="Remarks"
          class="input-field"
          :class="{ 'input-error': RemarksError }"
        ></u--input>
        <text class="error-message" v-if="RemarksError">{{ RemarksError }}</text>
      </view>

      <!-- 提示信息 -->
      <view class="tips">
        <text class="tips-title">Tips:</text>
        <text class="tips-content">
          Please make sure that your UPI collection address is correct, otherwise you will not be responsible for any failure to receive payment.
        </text>
      </view>

      <!-- 提交按钮 -->
      <view class="submit-btn">
        <u-button
          :loading="loading"
          :disabled="loading"
          type="primary"
          @click="submit"
          text="Submit"
          class="btn-primary"
        ></u-button>
      </view>
    </view>
  </view>
</template>


<script>
import heade from "@/components/heade.vue";
import { userBank_addUserBank } from "../../common/api";

export default {
  components: {
    heade,
  },
  data() {
    return {
      Remarks: "",
      toaccount2: "",
      toaccount: "",
      id: "",
      tg: "",
      monto: "",
      loading: false,
      toaccountError: "", // UPI Address 错误提示
      toaccount2Error: "", // Confirm UPI Address 错误提示
      RemarksError: "", // Remarks 错误提示
    };
  },
  onLoad(options) {
    this.id = options.id;
    this.monto = options.monto;
    this.tg = options.tg;
  },
  methods: {
    submit() {
      // 清空之前的错误提示
      this.toaccountError = "";
      this.toaccount2Error = "";
      this.RemarksError = "";

      // 验证 UPI Address 是否为空
      if (!this.toaccount) {
        this.toaccountError = "UPI Address is required";
        return;
      }

      // 验证 Confirm UPI Address 是否为空
      if (!this.toaccount2) {
        this.toaccount2Error = "Confirm UPI Address is required";
        return;
      }

      // 验证 UPI Address 和 Confirm UPI Address 是否一致
      if (this.toaccount !== this.toaccount2) {
        this.toaccount2Error = "UPI Address does not match";
        return;
      }

      // 验证 Remarks 是否超过 20 字符
      if (this.Remarks.length > 20) {
        this.RemarksError = "Remarks cannot exceed 20 characters";
        return;
      }

      // 提交逻辑
      this.loading = true;
      userBank_addUserBank({
        bankUsername: "1", // 默认值
        cardNum: this.toaccount,
        ifsc: "1", // 默认值
        remarks: this.Remarks,
        branchName: "1", // 默认值
        status: 1,
      })
        .then((res) => {
          this.loading = false;
          if (res.data.code === 200) {
            uni.showToast({
              title: "Successfully added",
              icon: "none",
            });
            uni.reLaunch({
              url: `./bank_manage?id=${this.id}&monto=${this.monto}&tg=${this.tg}`,
            });
          }
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    back() {
      uni.reLaunch({
        url: `./bank_manage?id=${this.id}&monto=${this.monto}&tg=${this.tg}`,
      });
    },
  },
};
</script>



<style lang="scss" scoped>
.account {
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

.account-content {
  padding: 20px;
  margin-top: 70px;

  .input-group {
    margin-bottom: 24px;

    .input-label {
      font-size: 14px;
      color: #666;
      margin-bottom: 8px;
      display: block;
    }

    .input-field {
      background-color: #fff;
      border-radius: 10px;
      padding: 16px; /* 增加内边距 */
      height: 36px; /* 增加高度 */
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: box-shadow 0.2s ease, border-color 0.2s ease;
      font-size: 16px; /* 增加字体大小 */
      display: flex;
      align-items: center;

      &:focus {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      &.input-error {
        border: 1px solid #ff4d4f;
      }
    }

    .error-message {
      font-size: 12px;
      color: #ff4d4f;
      margin-top: 4px;
      display: block;
    }
  }

  .tips {
    background-color: #fff;
    border-radius: 12px;
    padding: 16px;
    margin-top: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    .tips-title {
      font-size: 14px;
      font-weight: bold;
      color: #ff4d4f;
      margin-bottom: 8px;
      display: block;
    }

    .tips-content {
      font-size: 12px;
      color: #666;
    }
  }

  .submit-btn {
    margin-top: 40px;

    .btn-primary {
      width: 100%;
      height: 56px; /* 与输入框高度匹配 */
      border-radius: 12px;
      font-size: 16px;
      font-weight: bold;
      background-color: #1c52ff;
      color: #fff;
      transition: opacity 0.2s ease;

      &:active {
        opacity: 0.8;
      }
    }
  }
}
</style>