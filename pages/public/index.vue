
<template>
  <view class="container"> </view>
</template>

<script>
export default {
  data() {
    return {};
  },

  onLoad(event) {},
  onShow() {
    let token = uni.getStorageSync("token");
    if (token) {
      uni.switchTab({
        url: `/pages/index/index`,
      });
    } else {
      uni.navigateTo({
        url: "./login",
      });
    }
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

.titleb {
  margin-top: 30px;
  width: 100%;
  height: 10upx;
  position: relative;
}

.titleb text {
  width: 140px;
  text-align: center;
  position: absolute;
  font-size: 28upx;
  color: #999;
  left: 50%;
  margin-left: -70px;
  background: #fff;
  z-index: 2;
}

.titleb:after {
  position: absolute;
  left: 20upx;
  right: 20upx;
  content: "";
  width: auto;
  height: 1upx;
  background: #ddd;
  z-index: 1;
}

.dlg {
  margin-top: 20px;
}

.dlg > view {
  margin: 0 20upx;
}

.dlg > view > view {
  color: #999;
}

.dlg > view image {
  width: 104upx;
  height: 104upx;
  border-radius: 50%;
  display: block;
}

.wrapper {
  margin-top: 56upx;
  position: relative;
  z-index: 90;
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

.left-top-sign {
  font-size: 120upx;
  color: $page-color-base;
  position: relative;
  left: 10upx;
}

.right-top-sign {
  position: absolute;
  top: 80upx;
  right: -30upx;
  z-index: 95;

  &:before,
  &:after {
    display: block;
    content: "";
    width: 400upx;
    height: 80upx;
    background: #b4f3e2;
  }

  &:before {
    transform: rotate(50deg);
    border-radius: 0 50px 0 0;
  }

  &:after {
    position: absolute;
    right: -198upx;
    top: 0;
    transform: rotate(-50deg);
    border-radius: 50px 0 0 0;
    /* background: pink; */
  }
}

.left-bottom-sign {
  position: absolute;
  left: -270upx;
  bottom: -350upx;
  border: 100upx solid #d0d1fd;
  border-radius: 50%;
  padding: 180upx;
}

.welcome {
  position: relative;
  left: 50upx;
  top: -90upx;
  font-size: 46upx;
  color: #555;
  text-shadow: 1px 0px 1px rgba(0, 0, 0, 0.2);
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

.forget-section {
  font-size: $font-sm + 2upx;
  color: $font-color-spec;
  text-align: center;
  margin-top: 40upx;
}

.dsfdlbox {
  position: absolute;
  left: 0;
  bottom: 70upx;
  width: 100%;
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
.placeholderA {
  font-size: 28upx;
  font-family: Regular;
  font-weight: 400;
  color: #d4d4d4;
}
</style>
