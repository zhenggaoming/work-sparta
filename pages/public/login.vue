<template>
  <view class="container">
      <heade class="heade">
      <view class="left" slot="left">
      </view>
      <view class="center" slot="center"> </view>
	  <!-- <view class="right" slot="right">X</view> -->
    </heade>
  <view class="logo">
	<!-- <view class="cha" @click="tologin2">X</view> -->
	  <image src="@/static/loginLogo.png" alt="">
  </view>
    <view class="wrapper">
      <view class="input-content">
        <view class="input-item">
		<view class="incon"><image src="@/static/email.png"></view>
          <input
            class="input"
            type="text"
            v-model="mobile"
            :adjust-position="tui"
            placeholder="Email Address"
            cursor-spacing="190"
            placeholder-class="placeholderA"
          />
        </view>
        <view class="input-item">
		<view class="incon">
      <image class="incon_img" src="@/static/suo.png"></view>
            <!-- onKeypress="javascript:if(event.keyCode == 32)event.returnValue = false" -->

          <input
            type="mobile"
            v-model="password"
            v-bind:focus="this.paswfocus"
            class="pwd"
            placeholder="Enter email password"
            placeholder-class="placeholderA"
            maxlength="20"
            cursor-spacing="100"
            :password='type'
            data-key="password"
          />


   <div class="eyes">
     <image @click="type = !type" src="@/static/eys.png" mode="" v-if="type == true"></image>
       <image @click="type = !type" src="@/static/eys2.png" mode="" v-else></image>
   </div>
        </view>
      </view>


      <button :disabled='loading' class="confirm-btn confirm-btn2" @click="toLogin" :loading='loading' v-if="password && mobile">Log in</button>
      <button class="confirm-btn "  v-else>Log in</button>
      <view class="forgot_pwd">
          <view class="forgot" @tap="onset()"
          >Forgot password？</view>
      </view>
	   <view
          class="register"
          @tap="onzctap()"
          >Create Account</view
        >
        <view class="foot_txt">
          Log in and register to agree to the "User Agreement" and "Privacy Information"
        </view>
    </view>
  </view>
</template>

<script>
import { toLogin } from "../../common/api";
import { mapMutations } from "vuex";
import heade from "@/components/heade";

export default {
  data() {
    return {
      mobile: "",
      password: "",
      logining: false,
      userfocus: false,
      paswfocus: false,
      openid: "",
      tui:true,
      loading: false,
      zcmsg: "欢迎回来！",
      type: true,
    };
  },
  components: {
    heade,
  },
  onBackPress() {
    return true;
  },
  onLoad() {},
  onReady() {
  // 监听键盘高度变化，处理用户点击输入法中的^,input框位置显示有问题
  uni.onKeyboardHeightChange(res => {
	if(res.height < 10){
	    this.bottomHeight='0upx'
	}else{
      //这里就不要带单位了，因为加上单位视觉上会有一点缓慢向上推的过程
	    this.bottomHeight=this.keywordHeight
	}
  })
},
  methods: {
    ...mapMutations(["login"]),


    onset() {
      uni.navigateTo({
        url: "/pages/public/forgot_password/forgot_password",
      });
    },

    onzctap() {
      uni.navigateTo({
        url: "/pages/public/regiest/regiest",
      });
    },

    isPhone() {},
     getheightCont(e){
    // input 展示的位置
    this.bottomHeight=(e.detail.height)+"px";
    this.keywordHeight=(e.detail.height)+"px";
  },
  initheight(){
     this.bottomHeight='0rpx'
  },
    async toLogin() {
      let reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
      if (!this.mobile) {
        uni.showToast({
          title: "The mailbox cannot be empty",
          icon: "none",
        });
        return false;
      } else if (!reg.test(this.mobile)) {
        uni.showToast({
          title: "The mailbox format is incorrect",
          icon: "none",
        });
        return false;
      }

      if (!this.password) {
        uni.showToast({
          title: "The password cannot be empty",
          icon: "none",
        });
        return false;
      }
      this.loading = true;

      toLogin({
        email: this.mobile.replace(/[, ]/g, ""),
        password: this.password.replace(/[, ]/g, ""),
      })
        .then((res) => {
          console.log(res);
          if (res.data.code == 200) {
            uni.setStorageSync("token", res.data.data.token);
            uni.setStorageSync("email", res.data.data.email);
            uni.setStorageSync("activate", res.data.data.activate);
            // uni.showToast({
            // 					title:uni.getStorageSync('token')
            // 				})
            uni.showToast({
              title: "Log in successfully",
              icon: "none",
              success: () => {
                setTimeout(function () {
                  uni.switchTab({
                    url: `/pages/index/index`,
                  });
                }, 1000);
              },
            });
          }
          this.loading = false;
        })
        .catch((err) => {
          uni.showToast({
            title: "Login failed",
            icon: "none",
          });
          this.loading = false;
        });
    },
  },
  onShow() {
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

.wrapper {
  position: relative;
  z-index: 90;
  background: #fff;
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

  .tit {
    height: 50upx;
    line-height: 56upx;
    font-size: $font-sm + 2upx;
    color: $font-color-base;
  }
  .uni-input-input {
    width: 562upx;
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
  width: 666upx;
  height: 92upx;
  line-height: 76upx;
  border-radius: 262upx;
  margin-top: 48upx;
  background: #e0e0e0;
  color: #fff;
  font-size: $font-lg;

  &:after {
    border-radius: 100px;
  }
}
.confirm-btn2 {
  background: #033fff;
}

.logo {
  margin: 18upx 0 138upx;
  position: relative;

  .cha {
    top: -100upx;
    right: 40upx;
    position: absolute;
  }
  image {
    display: block;
    width: 184upx;
    height: 184upx;
    margin: auto;
  }
}
.forgot {
  font-size: 24upx;
  font-family: Regular;
  font-weight: 400;
  color: #8c8c8c;
  line-height: 1;
  width: 270upx;
  margin: auto;
}
.forgot_pwd {
  width: 100%;
  margin-top: 64upx;
  text-align: center;
}
.register {
  font-size: 28upx;
  font-family: Medium;
  font-weight: 500;
  color: #033fff;
  text-align: center;
}
.placeholderA {
  font-size: 28upx;
  font-family: Regular;
  font-weight: 400;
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
.eyes {
  position: absolute;
  right: 120upx !important ;
  top: 70upx !important;
  image {
    width: 40upx;
  }
}
.pwd {
  padding-right: 120upx;
}
.text_create {
  text-align: center;
  margin-top: 10upx;
  margin-bottom: 32upx;
}
.foot_txt {
  width: 606upx;
  height: 70upx;
  font-size: 28upx;
  font-family: Regular;
  font-weight: 400;
  color: #bfbfbf;
  line-height: 1.2;
  margin: auto;
  text-align: center;
  margin-top: 118upx;
}
</style>
