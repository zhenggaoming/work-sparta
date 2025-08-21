<template>
  <view class="uni-tab-bar">
    <scroll-view scroll-x class="uni-swiper-tab u-f u-f-jsb">
      <block v-for="(tab, index) in tabBars" :key="tab.id">
        <view
          class="swiper-tab-list"
          :class="{ active: tabIndex == index }"
          @tap="tabtap(index)"
        >
          {{ tab.name }}
          <view class="swiper-tab-line"></view>
        </view>
      </block>
    </scroll-view>
  </view>
</template>

<script>
export default {
  props: {
    tabBars: Array,
    tabIndex: Number,
  },
  methods: {
    // tabbar点击事件
    tabtap(index) {
      // this.tabIndex=index
      // console.log(index)
      this.$emit("tabtap", index);
    },
  },
};
</script>

<style>
.uni-swiper-tab {
    background: transparent;

  height: 36px;
  line-height: 36px;
}
.uni-swiper-tab {
  border: none;
}
.swiper-tab-list {
  color: #999;
  width: 50upx;
  font-size: 24upx;
  font-family: Regular;
  margin-left: 42upx;
  font-weight: 400;
  color: #999999;
}
.uni-tab-bar .active {
  color: #262626;
  width: 54upx;
  font-size: 28upx;
  font-family: Medium;
  font-weight: 500;
  color: #262626;
}
.active .swiper-tab-line {
  border-bottom: 4upx solid #033fff;
}
</style>
