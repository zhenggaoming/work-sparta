<template>
  <view class="content">
	
	<view class="header">
	  <view class="back-icon" @click="goBack">‹</view>
	  <!-- 头部 -->
	    <text class="header-title">Bank Card Manage</text>
	  <view class="header-right" @click="showPopup">
	    <text @click="isshow">{{ show ? "Cancel" : "Edit" }}</text>
	  </view>
	</view>
	
	

    <!-- 银行卡列表 -->
    <view class="bank-list">
      <view class="bank-item" v-for="(item, index) in list" :key="index">
        <view class="bank-info">
          <view class="bank-details">
            <text class="label">UPI Address:</text>
            <text class="value">{{ item.cardNum }}</text>
          </view>
          <!-- 选择按钮放在最右侧 -->
          <view class="action-buttons">
            <u-radio-group v-model="radio" v-if="!show">
              <u-radio :name="index"></u-radio>
            </u-radio-group>
            <!-- 编辑模式下的删除按钮 -->
            <view class="delete-btn" v-if="show" @click="deleteItem(index)">
<!--              <image src="../../static/delete.png" mode=""></image -->>
            </view>
          </view>
        </view>
      </view>

      <!-- 添加银行卡 -->
      <view class="add-bank" @click="navto">
        <image src="../../static/addbank2.png" mode=""></image>
        <text>Add Bank Card</text>
      </view>
    </view>

    <!-- 底部按钮 -->
    <view class="footer">
      <button class="btn-submit" @click="goback" v-if="(id || tg) && !show">
        Submit
      </button>
      <button class="btn-delete" @click="remove" v-if="show">
        Delete Selected
      </button>
    </view>

    <!-- 加载状态 -->
    <u-loading-page :loading="isloading"></u-loading-page>
  </view>
</template>


<script>
import heade from "@/components/heade.vue";
import {
  userBank_userBank,
  order_userChangeReceiveBank,
  userBank_updateUserBankStatus,
} from "../../common/api";

export default {
  data() {
    return {
      value: "",
      radio: "",
      list: [],
      id: "",
      type: "",
      isloading: false,
      show: false,
      monto: "",
      tg: "",
    };
  },
  onLoad(options) {
    this.id = options.id;
    this.type = options.type;
    this.monto = options.monto;
    this.tg = options.tg;
    this.isloading = true;
  },
  components: {
    heade,
  },
  onShow() {
    this.getList();
  },
  methods: {
    navto() {
      uni.navigateTo({
        url: `./add_bank?id=${this.id}&monto=${this.monto}&tg=${this.tg}`,
      });
    },
	// 返回个人中心页面
	goBack() {
	  uni.navigateBack();
	},
    isshow() {
      this.show = !this.show;
    },
    deleteItem(index) {
      uni.showModal({
        title: "Confirm Delete",
        content: "Are you sure you want to delete this UPI address?",
        success: (res) => {
          if (res.confirm) {
            userBank_updateUserBankStatus(this.list[index].id, 0).then((res) => {
              if (res.data.code === 200) {
                uni.showToast({
                  title: "Deleted successfully",
                  icon: "none",
                });
                this.getList();
              }
            });
          }
        },
      });
    },
    async getList() {
      const res = await userBank_userBank();
      if (res.data.code === 200) {
        this.list = res.data.data;
        this.isloading = false;
      }
    },
    goback() {
      if (this.radio === "") {
        uni.showToast({
          title: "Please select an account",
          icon: "none",
        });
        return;
      }
      uni.setStorageSync("account", JSON.stringify(this.list[this.radio]));
      if (this.tg) {
        uni.reLaunch({
          url: `/pages/hostinghosting_second?monto=${this.monto}`,
        });
      }
      if (this.type) {
        order_userChangeReceiveBank({
          payOrderId: this.id,
          bankId: this.list[this.radio].id,
        }).then((res) => {
          if (res.data.code === 200) {
            uni.navigateTo({
              url: `../user/orderrw/orderinfo?id=${this.id}`,
            });
          }
        });
      }
    },
    back() {
      if (this.tg) {
        uni.navigateTo({
          url: `/pages/hostinghosting_second?monto=${this.monto}`,
        });
      } else if (this.type) {
        uni.navigateTo({
          url: `../user/orderrw/orderinfo?id=${this.id}`,
        });
      } else {
        uni.switchTab({
          url: "/pages/user/user",
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.content {
  background-color: #f5f5f7;
  min-height: 100vh;
}

.header {
  display: flex;
  background: linear-gradient(135deg, #007aff, #00c6ff);
  box-shadow: 0 4upx 12upx rgba(0, 122, 255, 0.2);
  border-bottom-left-radius: 40upx;
  border-bottom-right-radius: 40upx;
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
	color: #fff;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
	font-weight: bold;
  }
  .back-icon {
    font-size: 40upx;
    color: #fff;
    margin-right: 10upx;
  }
  .header-title {
    font-size: 18px;
    font-weight: bold;
    color: #fff;
  }
}

.bank-list {
  padding: 20px;
  margin-top: 80px;

  .bank-item {
    background-color: #fff;
    border-radius: 12px;
    margin-bottom: 16px;
    padding: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:active {
      transform: scale(0.98);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
    }

    .bank-info {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .bank-details {
        flex: 1;
        .label {
          font-size: 14px;
          color: #999;
        }

        .value {
          font-size: 16px;
          font-weight: bold;
          color: #333;
        }
      }

      .action-buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        width: 80px;

        .delete-btn {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;

          image {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }

  .add-bank {
    background-color: #fff;
    border-radius: 8px;
    padding: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: background-color 0.2s ease, transform 0.2s ease;

    &:active {
      background-color: #f0f0f0;
      transform: scale(0.98);
    }

    image {
      width: 24px;
      height: 24px;
      margin-right: 8px;
    }

    text {
      font-size: 16px;
      color: #1c52ff;
    }
  }
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background-color: #fff;
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);

  button {
    width: 100%;
    height: 48px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.2s ease;

    &:active {
      opacity: 0.8;
    }
  }

  .btn-submit {
    background-color: #1c52ff;
    color: #fff;
  }

  .btn-delete {
    background-color: #ff4d4f;
    color: #fff;
  }
}
</style>


