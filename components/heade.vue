<template>
  <view class="header">
    <slot name="left">
      <view class="left">
        <i
          style="color: rgb(255, 255, 255); font-size: 27px"
        ></i>
      </view>
    </slot>
    <slot name="center">
      <view class="center"> 收款账户列表</view>
    </slot>
    <slot name="right">
      <view class="right"></view>
    </slot>
  </view>
</template>

<script>
</script>

<style lang="scss" scoped>
.header {
  width: 100%;
  height: 88upx;
  padding: 0 62upx;
  display: flex;
  align-items: center;
  background-color: #fff;
  justify-content: space-between;

  .left {
    width: 33%;
    text-align: left;
  }

  .center {
    width: 33%;
    font-size: 32upx;
    font-family: Bold;
    font-weight: bold;
    color: #262626;
  }
  .right {
    font-size: 30upx;
    width: 33%;
    color: #fff;
    text-align: right;
  }
}
</style>
