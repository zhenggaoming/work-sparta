<template>
  <view class="container">
    <heade class="heade">
      <view class="left" slot="left">
        <image src="@/static/back2.png" @click="navBack" mode=""></image>
      </view>
      <view class="center" slot="center"> Forgot password </view>
	  <view class="right" slot="right"></view>
    </heade>
    <view class="wrapper">
      <view class="input-content">
          <view class="input-item">
		<view class="incon"><image src="@/static/email.png"></view>
          <input
            class="input"
            type="text"
            v-model="inputValue"
            placeholder="Email Address"
            placeholder-class="placeholderA"


          />
        </view>
   <view class="input-item">
		<view class="incon"><image class="incon_img" src="@/static/suo.png"></view>

          <input
            type="mobile"
            v-model="regCode"
            placeholder="Verification code"
            placeholder-class="placeholderA"
            maxlength="6"
          />

		<button :loading='loading'  :disabled="codedsb" :style="{ color: codedsb ? '#F57A34' : '#fff' }" @tap="getCheckNum" class="send" >
		{{ !codetime ? "send" : codetime + "s" }}
		</button>
        </view>



      </view>
      <button class="confirm-btn" v-if="inputValue && regCode"  @tap="onzcTap()">
        next
      </button>
	   <button class="confirm-btn confirm-btn2" v-else disabled >
        next
      </button>
    </view>
  </view>
</template>

<script>
import { sendUpdatePwdCode } from "@/common/api";
import heade from "@/components/heade";
import { mapMutations } from "vuex";
export default {
  data() {
    return {
      inputValue: "",
      regCode: "",
      pswd: "",
      ispswd: "",
      codedsb: false,
      disabled: true,
      codetime: 0,
      zcmsg: "欢迎回来！",
      openid: "",
      pid: "",
      nickName: "",
      avatarUrl: "",
      loading: false,
    };
  },
  components: {
    heade,
  },
  onLoad(event) {
    console.log(event);
    if (event.openId) {
      this.openid = event.openId;
      this.nickName = event.nickName;
      this.avatarUrl = event.avatarUrl;
      this.zcmsg = "绑定账号！";
    }
  },
  methods: {
    // 改变按钮状态
    OnBtnChange() {
      if (this.inputValue.length > 6 && this.code >= 1) {
        this.disabled = false;
        return;
      } else {
        this.disabled = true;
      }
    },
    async onzcTap() {
      let reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
      if (!this.inputValue) {
        uni.showToast({ title: "The mailbox cannot be empty", icon: "none" });
        return false;
      } else if (!reg.test(this.inputValue)) {
        uni.showToast({
          title: "The mailbox format is incorrect",
          icon: "none",
        });
        return false;
      }
      if (!this.regCode) {
        uni.showToast({
          title: "The verification code cannot be empty",
          icon: "none",
        });
        return false;
      }
      uni.navigateTo({
        url: `./forgot_password2?inputValue=${this.inputValue}&code=${this.regCode}`,
      });
    },
    async zc() {},
    async getCheckNum() {
      //写一个方法,里面添加接口的调用
      this.loading = true;
      this.codedsb = true;

      sendUpdatePwdCode({
        email: this.inputValue.replace(/[, ]/g, ""),
      })
        .then((res) => {
          console.log(res);
          if (res.data.code == 200) {
            this.codetime = 120;
            let timer = setInterval(() => {
              if (this.codetime > 0) {
                this.codetime--;
              } else {
                // this.codetime ='重新获取'
                clearInterval(timer);
                this.codedsb = false;
              }
              // console.log(this.codetime)
            }, 1000);
          }
          this.loading = false;
        })
        .catch((err) => {
          this.loading = false;
          this.codedsb = false;
        });
    },
    navBack() {
      uni.navigateTo({
        url: "/pages/public/login",
      });
    },
  },
};
</script>

<style lang="scss" scoped>
page {
  background: #fff;
}

.container {
  padding-top: 88upx;
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #fff;
}

.ymmm {
  position: absolute;
  right: 0upx;
  top: 0upx;
  height: 60px;
  padding-bottom: 50upx;
  color: #f17503;
  padding-right: 30upx;
  font-size: 28upx;
  border: 0upx !important;
  background: transparent !important;
}

.ymmm:after {
  border: none;
}

.wrapper {
  position: relative;
  z-index: 90;
  margin-top: 56upx;
  background: #fff;
}

.back-btn {
  position: absolute;
  left: 40upx;
  z-index: 9999;
  padding-top: var(--status-bar-height);
  top: 40upx;
  font-size: 40upx;
  color: $font-color-dark;
}

.input-content {
  padding: 0 40upx;
}

.input-item {
  display: flex;
  align-items: center;
  height: 140upx;
  border-radius: 38upx 38upx 38upx 38upx;
  opacity: 1;
  border: 2upx solid #f1f1f1;
  margin-bottom: 32upx;
  position: relative;

  &:last-child {
    margin-bottom: 0;
  }
  .incon {
    flex: 0 0 108upx;
    height: 100%;
    position: relative;
    &::after {
      position: absolute;
      content: "";
      width: 1px;
      height: 76upx;
      right: 0;
      top: 32upx;
      opacity: 1;
      background: #f1f1f1;
    }
    .incon_img {
      width: 29upx;
      height: 38upx;
    }
  }

  image {
    width: 38upx;
    height: 30upx;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto;
  }

  input {
    height: 60upx;
    font-size: $font-base + 2upx;
    color: $font-color-dark;
    width: 562upx;
    padding-left: 32upx;
  }
}

.confirm-btn {
  margin: 0 42upx;

  border-radius: 262upx;
  height: 92upx;
  line-height: 92upx;
  margin-top: 128upx;
  //   background: rgb(209, 99, 45);
  //  background: ;
  background: #033fff;

  /* 标准的语法（必须放在最后） */
  color: #fff !important;
  font-size: $font-lg;

  &:after {
    border-radius: 100px;
  }
}
.confirm-btn2 {
  background: #e0e0e0 !important;
}

.left {
  display: flex;
  align-items: center;
  image {
    width: 20upx;
    height: 40upx;
  }
}
.heade {
  background: #fff;
}
.send {
  font-size: 28upx;
  font-family: Regular;
  font-weight: 400;
  text-align: center;
  background: #033fff;
  flex: 0 0 112upx;
  height: 52upx;
  color: #ffffff;
  line-height: 52upx;
  margin-right: 40upx;
  border-radius: 16upx;
  border: none;
  outline: none;
}
.num {
  font-size: 28upx;
  font-family: DIN-Medium;
  font-weight: 500;
  color: #f57a34;
  background: #fff;
  border: none;
  outline: none;
}
uni-button[disabled] {
  background: #fff;
}
uni-button:after {
  border: 0;
}
.placeholderA {
  font-size: 28upx;
  font-family: Regular;
  font-weight: 400;
  color: #d4d4d4;
}
</style>
