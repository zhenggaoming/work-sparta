<template>
  <view class="index-main">
 <heade class="heade">
      <view class="left" slot="left">
	        <image src="../../../static/retrun.png" @click="back" mode=""></image>

		   </view>
      <view class="center" slot="center"> Orders </view>
      <view class="right" slot="right"></view>
    </heade>
    <swiper-tab-head
	class="mtop"
      :tabBars="tabBars"
      :tabIndex="tabIndex"
      @tabtap="tabtap"
      :leftWidth = 'swiperIndex'
    ></swiper-tab-head>
    <view class="uni-tab-bar">

	  <view class="content animated fadeIn fast">
      <view class="search-con">
        <view class="search-list">
          <block v-for="(item, index) in listData" :key="index">
            <view class="search-nr" @tap="navto(index)">
              <view class="search-nrxx">
                <view class="Ubox1">
                  <view class="Ubox1_1">
                    <view class="li1">
                      <span class="fz fz3"><p>OrderId</p></span>
                    </view>
                    <view class="li1">
                      <span class="fz2"> {{ item.payOrderId }}</span>
                    </view>
                  </view>

                  <view class="Ubox1_1">
                    <view class="li1">
                      <view class="fz fz3"><p>Status</p></view>
                    </view>
                    <view class="li1">
                      <span class="fz2"> {{ item.statusA }}</span>
                    </view>
                  </view>

                  <view class="Ubox1_1">
                    <view class="li1">
                      <span class="fz"><p>Sell USDT Amount</p></span>
                    </view>
                    <view class="li1">
                      <span class="fz"><p>Receivable INR Amount (₹)</p></span>
                    </view>
                  </view>
                  <view class="Ubox1_1">
                    <view class="li1">
                      <span class="fz2 fzbig"> {{ item.amount }}</span>
                    </view>
                    <view class="li1">
                      <span class="fz2 fzbig">
                        {{ item.actualLocalAmount }}</span
                      >
                    </view>
                  </view>
                  <view class="Ubox1_1">
                    <view class="li1">
                      <span class="fz"><p>rate</p></span>
                    </view>
                  </view>
                  <view class="Ubox1_1 Ubox1_2">
                    <view class="li1">
                      <span class="fz2">
                        {{ item.userRatio }}
                      </span>
                    </view>
                  </view>

                  <view class="Ubox1_1 Ubox1_3">
                    <view class="">
                      <span>time:</span>
                      {{ item.createTime }}
                    </view>
                    <view class="">
                      <span style="color: #007aff">Details></span>
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </block>
        </view>
      </view>
    </view>
    </view>
  </view>
</template>

<script>
import uniCountdown from "@/components/uni-countdown/uni-countdown.vue";
import swiperTabHead from "components/user/swiper-tab-head.vue";
import loadMmore from "components/common/load-more.vue";
import heade from "@/components/heade";
import noThing from "components/common/no-thing.vue";
import { order_userOrderPage } from "@/common/api";
export default {
  components: {
    swiperTabHead,
    loadMmore,
    noThing,
    heade,
    uniCountdown,
  },
  data() {
    return {
      //倒计时
      testHour: 0,
      testMinute: 0,
      testSecond: 0,

      swiperheight: 500,
      tabIndex: 0,
      listid: 0,
      ims: this.config.webUrl,
      last_id: 0,
      reload: true,
      listData: [],
      status: "more",
      swiperIndex:'',
      tab:[],
pageNo:1,
pageSize:10,
      tabBars: [
        {
          name: "All",
          id: [1,2,3,4,5,6,7],
        },
        {
          name: "Waiting for confirmation",
          id: [2],
        },
        {
          name: "completed",
          id: [4],
        },
        {
          name: "Cancelled",
          id: [7],
        },
        {
          name: "Waiting for Payment",
          id: [1],
        },
        {
          name: "In payment",
          id: [3],
        },
        {
          name: "Deferred confirmation",
          id: [5],
        },
        {
          name: "Frozen",
          id: [6],
        },
      ],
    };
  },
  //动态倒计时
  created() {
    setTimeout(() => {
      this.testHour = 1;
      this.testMinute = 1;
      this.testSecond = 0;
    }, 2000);
  },
  // 标题栏input搜索框点击
  // onNavigationBarSearchInputClicked() {
  // 	uni.navigateTo({
  // 		url: '../search/search'
  // 	});
  // },
  onLoad(e) {
    if (e.stype) {
      this.tabIndex = e.stype * 1;
      this.getList(this.pageNo);
      if(e.stype == 0){
        this.swiperIndex = '0'
      }else if(e.stype == 2){
        this.swiperIndex = '187'
      }else if(e.stype == 7){
        this.swiperIndex = '415'
      }
    } else {
      this.getList(this.pageNo);
    }
    uni.getSystemInfo({
      success: (res) => {
        let height = res.windowHeight - uni.upx2px(100);
        this.swiperheight = height;
      },
    });
  },
  onShow() {},

  methods: {
    timeup() {
      uni.showToast({
        title: "时间到",
      });
    },
    getList(pageNo) {
      return order_userOrderPage({
        pageNo:pageNo,
        pageSize:this.pageSize,
        listStatus: this.tabBars[this.tabIndex].id,
      }).then((res) => {

         if (res.data.code == 200) {
          if (res.data.data.records.length == 0) {
            uni.showToast({
              title: "No more data",
              icon: "none",
            });
          }

            if (this.pageNo != 1) {
            this.listData = this.listData.concat(res.data.data.records);
          } else {
            this.listData = res.data.data.records;
          }
            if (this.listData) {
          this.listData.map((item) => {
            if (item.status == 1) {
              item.statusA = "Waiting for Payment";
            } else if (item.status == 2) {
              item.statusA = "Waiting for confirmation";
            } else if (item.status == 3) {
              item.statusA = "In payment";
            } else if (item.status == 4) {
              item.statusA = "completed";
            } else if (item.status == 5) {
              item.statusA = "Deferred confirmation";
            } else if (item.status == 6) {
              item.statusA = "Frozen";
            } else if (item.status == 7) {
              item.statusA = "Cancelled";
            }
          });
        }
         }


      });
    },
    back() {
      uni.switchTab({
        url: `/pages/user/user`,
      });
    },
    navto(index) {
      uni.navigateTo({
        url: `./orderinfo?id=${this.listData[index].payOrderId}&type=order`,
      });
    },
    // tabbar点击事件
    tabtap(index) {
      this.tabIndex = index;
       this.listData = []
      this.pageNo  = 1
      this.getList(this.pageNo );

    },
 onPullDownRefresh() {
            let _self = this
            setTimeout(function() {
                uni.stopPullDownRefresh(); //停止当前页面下拉刷新
                _self.pageNo = 1;
                _self.listData = []
                _self.getList(_self.pageNo);
            }, 500);
        },

        // 上拉加载
        onReachBottom() {
            let _self = this
            uni.showNavigationBarLoading()
            console.log('reach');
            setTimeout(function() {
                _self.pageNo++;
                _self.getList(_self.pageNo)
                uni.hideNavigationBarLoading()
            }, 500);
        },
    ondoctTap(id) {},
    //得到的秒换算成时分秒
    djs: function (ms) {
      var h = parseInt(ms / (60 * 60));
      var m = parseInt((ms % (60 * 60)) / 60);
      var s = (ms % (60 * 60)) % 60;
      return h + "小时" + m + "分" + s + "秒";
    },
  },
};
</script>

<style lang="scss">
page {
  background: #f5f5f9;
  /* background: #fca256; */
}
.index-main {
  padding-top: 88upx;
}


/* 底部分享 */
.uni-share {
  background: #fff;
}

.uni-share-title {
  line-height: 60upx;
  font-size: 24upx;
  padding: 15upx 0;
  text-align: center;
}

.uni-share-content {
  display: flex;
  flex-wrap: wrap;
  padding: 15px;
}

.uni-share-content-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 33.3333%;
  box-sizing: border-box;
}

.uni-share-content-image {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 80upx;
  height: 80upx;
  overflow: hidden;
  border-radius: 10upx;
}

.uni-share-content-image .image {
  width: 100%;
  height: 100%;
}

.uni-share-content-text {
  font-size: 26upx;
  color: #333;
  padding-top: 5px;
  padding-bottom: 10px;
}

.uni-share-btn {
  height: 90upx;
  line-height: 90upx;
  border-top: 1px #f5f5f5 solid;
  text-align: center;
  color: #666;
}

.Ubox1 {
  position: relative;



  .Ubox1_1 {
    padding: 0 16upx;
    display: flex;
    justify-content: space-between;

    flex-wrap: wrap;
    align-items: center;
  }
  .Ubox1_2 {
    border-bottom: 1px solid #ececec;
  }
  .Ubox1_3 {
    margin: 32upx 0;
    span {
      margin-right: 16upx;
      font-size: 20upx;
      font-family: Regular;
      font-weight: 400;
      color: #333333;
    }
    font-size: 24upx;
    font-family: DIN-Regular;
    font-weight: 400;
    color: #262626;
  }

  .li1 {
    width: 50%;
    text-align: left;
  }

  .fz {
    font-size: 20upx;
    // font-size: calc(40upx - 20upx);
    font-family: Regular;
    font-weight: 400;
    display: block;
    // display: block;

    color: #333333;

    p {
      white-space: nowrap;
      // -webkit-transform: scale(0.85);
      // -moz-transform: scale(1);
    }
  }

  .fz2 {
    margin-top: 16upx;
    margin-bottom: 16upx;
    font-size: 24upx;
    font-family: DIN-Regular;
    display: block;
    font-weight: 400;
    color: #262626;
  }
  .fzbig {
    font-size: 38upx;
    color: #ff5a5f;
  }
  .fz3 {
    margin-top: 18upx;
  }
}

.btn {
  width: 100%;
  height: 80upx;
  background-color: #ff5a5f;
  color: #fff;
  text-align: center;
  line-height: 80upx;
  position: fixed;
  bottom: 0;
}

.Ubox1_1 {
  display: flex;
  justify-content: space-between;
}

.li1 {
  display: flex;
}

.dia {
  .dia_p2 {
    display: flex;
    justify-content: space-between;
  }
}

.box1_content {
  display: flex;
}

.left {
  display: flex;
  align-items: center;
  image {
    width: 20upx;
    height: 40upx;
  }
}
.center {
  font-size: 40upx;
  font-family: Bold;
  font-weight: bold;
  color: #262626;
}
.heade {


   background: #fff;
  position: fixed;
  height: 176upx !important;
  padding-top: 88upx !important;
  z-index: 999 !important;
  top: 0;
}
.box1_account {
  padding: 30upx;
  border: 1px solid #000;
}
.search-nr {
  width: 100%;
  min-height: 88px;
margin-top: 16upx;
  border-radius: 16upx;

  -webkit-box-shadow: 0 0 20px rgba(0, 0, 0, 0.08);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.08);

  background: #fafafa;
  position: relative;
  overflow: hidden;
}
.search-con {
  margin: 0 32upx;
}
.mtop{
margin-top: 88upx;
}
.search-list{
  margin-bottom: 50upx;
}
</style>
