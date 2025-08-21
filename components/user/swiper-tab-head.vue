<template>
  <view class="uni-tab-bar">
    <scroll-view
      scroll-x
	  style="width:100%;height:36px"
      :scroll-into-view="scrollto"
	   scroll-with-animation="true"
	   :scroll-left="leftWidth"
      class="uni-swiper-tab u-f u-f-jsb"
    >
      <block
        v-for="(tab, index) in tabBars"
        :id="'date-' + index"
        :key="tab.id"
      >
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
	leftWidth:String
  },
  data() {
    return {
      scrollto: "",
    };
  },
  methods: {
    // tabbar点击事件
    tabtap(index) {
      // this.tabIndex=index
      // console.log(index)
      this.scrollto = "date-" + (index == 0 ? 0 : index - 1);
      console.log(this.scrollto);
      this.$emit("tabtap", index);
    },
	scroll(e){
		console.log(e.detail.scrollLeft);
		// this.leftWidth = e.detail.scrollLeft
	}
  },
};
</script>

<style lang='scss' scoped>
.uni-swiper-tab {
  background: #fff;
  border: none;

  line-height: 36px;
}

.uni-scroll-view-content {
  display: flex !important;
  // justify-content: space-between !important;

}
.swiper-tab-list {
  width: auto;
  color: #999;
  font-size: 24upx;
  font-family: Regular;
  font-weight: 400;
  color: #999999;
  margin-left: 40upx;
}
.uni-tab-bar .active {
  color: #262626;
  font-size: 28upx;
  font-family: Medium;
  font-weight: 500;
  color: #262626;
}
.active .swiper-tab-line {
  border-bottom: 4upx solid #033fff;
}

</style>
