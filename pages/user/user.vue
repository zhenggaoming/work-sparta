<template>
  <view class="container animated fadeIn fast">
    <!-- 用户信息区域 -->
    <view class="user-section">
      <view class="user-info-box">
        <view class="portrait-box">
          <view class="portrait">{{ userInitial }}</view>
        </view>
        <view class="info-box">
          <text class="username">{{
            userdata.email ? userdata.email : "tourists"
          }}</text>
        </view>
      </view>
    </view>

    <!-- 余额和操作区域 -->
    <view
      class="cover-container"
      :style="[
        {
          transform: coverTransform,
          transition: coverTransition,
        },
      ]"
      @touchstart="coverTouchstart"
      @touchmove="coverTouchmove"
      @touchend="coverTouchend"
    >
      <view class="balance-section">
        <view class="balance-card">
          <text class="balance-title">Current Points</text>
          <text class="balance-amount">{{ userdata.balance || "0" }}</text>
          <view class="balance-actions">
            <view class="action-btn" @click="navTo('/pages/wallet/wallet')">
              <text>View Details</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 功能入口 -->
      <view class="history-section icon">
        <view
          class="list-cell b-b"
          @click="navTo('/pages/wallet/balance')"
        >
          <text class="cell-icon yticon history">📜</text>
          <text class="cell-tit">Transaction History</text>
          <text class="cell-more yticon icon-you">›</text>
        </view>
        <!-- 新增：银行卡管理 -->
        <view
          class="list-cell b-b"
          @click="navTo('/pages/bank/bank_manage')"
        >
          <text class="cell-icon yticon bank-card">💳</text>
          <text class="cell-tit">Bank Card Management</text>
          <text class="cell-more yticon icon-you">›</text>
        </view>
        <view
          class="list-cell b-b"
          @click="navTo('/pages/center/security-center')"
        >
          <text class="cell-icon yticon security">🔒</text>
          <text class="cell-tit">Security Center</text>
          <text class="cell-more yticon icon-you">›</text>
        </view>
        <view class="list-cell b-b" @click="navTo('/pages/center/feedback')">
          <text class="cell-icon yticon feedback">💬</text>
          <text class="cell-tit">Feedback</text>
          <text class="cell-more yticon icon-you">›</text>
        </view>
        <view class="list-cell b-b" @click="navTo('/pages/center/contactCustomerService')">
          <text class="cell-icon yticon customer-service">📞</text>
          <text class="cell-tit">Contact Customer Service</text>
          <text class="cell-more yticon icon-you">›</text>
        </view>
        <view class="list-cell b-b" @click="navTo('/pages/center/about-us')">
          <text class="cell-icon yticon about">ℹ️</text>
          <text class="cell-tit">About Us</text>
          <text class="cell-more yticon icon-you">›</text>
        </view>
        <view class="list-cell b-b" @click="navTo('/pages/settings/settings')">
          <text class="cell-icon yticon settings">⚙️</text>
          <text class="cell-tit">Settings</text>
          <text class="cell-more yticon icon-you">›</text>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { mapMutations } from "vuex";
import { order_getH5IndexCount, user_getUserDetail } from "@/common/api.js";

let startY = 0,
  moveY = 0,
  pageAtTop = true;

export default {
  data() {
    return {
      coverTransform: "translateY(0px)",
      coverTransition: "0s",
      moving: false,
      userdata: [],
    };
  },
  computed: {
    // 获取用户名的首字母作为头像
    userInitial() {
      if (this.userdata.email) {
        return this.userdata.email.charAt(0).toUpperCase();
      }
      return "T";
    },
  },
  onShow() {
    let data = uni.getStorageSync("token");
    if (data) {
      order_getH5IndexCount().then((res) => {
        if (res.data.data.waitHandleOrderNum > 0) {
          let a = res.data.data.waitHandleOrderNum;
          uni.setTabBarBadge({
            index: 1,
            text: a.toString(),
          });
        } else {
          uni.removeTabBarBadge({
            index: 1,
          });
        }
      });
    }

    user_getUserDetail().then((res) => {
      if (res.data.code == 200) {
        this.userdata = res.data.data;
        uni.setStorageSync("email", this.userdata.email);
      }
    });
  },
  methods: {
    ...mapMutations(["navigate"]),
    navTo(url) {
      uni.navigateTo({
        url,
      });
    },
    // 联系客服
    contactCustomerService() {
      uni.makePhoneCall({
        phoneNumber: "1234567890", // 替换为实际的客服电话
      });
    },
    coverTouchstart(e) {
      if (pageAtTop === false) return;
      this.coverTransition = "transform .1s linear";
      startY = e.touches[0].clientY;
    },
    coverTouchmove(e) {
      moveY = e.touches[0].clientY;
      let moveDistance = moveY - startY;
      if (moveDistance < 0) {
        this.moving = false;
        return;
      }
      this.moving = true;
      if (moveDistance >= 80 && moveDistance < 100) {
        moveDistance = 80;
      }
      if (moveDistance > 0 && moveDistance <= 80) {
        this.coverTransform = `translateY(${moveDistance}px)`;
      }
    },
    coverTouchend() {
      if (this.moving === false) return;
      this.moving = false;
      this.coverTransition = "transform 0.3s cubic-bezier(.21,1.93,.53,.64)";
      this.coverTransform = "translateY(0px)";
    },
  },
};
</script>

<style lang="scss">
page {
  background: #f5f7fa;
}

.user-section {
  height: 300upx;
  padding: 60upx 30upx 0;
  background: linear-gradient(135deg, #007aff, #00c6ff);
  border-bottom-left-radius: 40upx;
  border-bottom-right-radius: 40upx;
  box-shadow: 0 4upx 12upx rgba(0, 122, 255, 0.2);

  .user-info-box {
    display: flex;
    align-items: center;

    .portrait-box {
      width: 120upx;
      height: 120upx;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;

      .portrait {
        font-size: 60upx;
        font-weight: bold;
        color: #fff;
      }
    }

    .info-box {
      margin-left: 30upx;

      .username {
        font-size: 36upx;
        font-weight: bold;
        color: #fff;
      }

      .user-email {
        font-size: 24upx;
        color: rgba(255, 255, 255, 0.8);
        margin-top: 10upx;
      }
    }
  }
}

.cover-container {
  margin-top: -80upx;
  padding-bottom: 20upx;

  .balance-section {
    margin: 0 30upx;

    .balance-card {
      background: #fff;
      border-radius: 24upx;
      padding: 40upx 30upx;
      box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

      .balance-title {
		margin-right: 30px; // 添加右边距
        font-size: 28upx;
        color: #666;
      }

      .balance-amount {
        font-size: 60upx;
        font-weight: bold;
        color: #007aff;
        margin-top: 20upx;
      }

      .balance-actions {
        margin-top: 30upx;

        .action-btn {
          background: #007aff;
          padding: 20upx 30upx;
          border-radius: 50upx;
          text-align: center;

          text {
            font-size: 28upx;
            color: #fff;
          }
        }
      }
    }
  }

  .history-section {
    margin: 30upx;
    background: #fff;
    border-radius: 24upx;
    box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

    .list-cell {
      display: flex;
      align-items: center;
      padding: 30upx;
      border-bottom: 1upx solid #f5f5f5;

      .cell-icon {
        font-size: 40upx;
        margin-right: 20upx;
      }

      .cell-tit {
        flex: 1;
        font-size: 28upx;
        color: #333;
      }

      .cell-more {
        font-size: 24upx;
        color: #999;
      }
    }
  }
}
</style>
