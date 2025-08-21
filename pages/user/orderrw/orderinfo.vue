<template>
  <view class="page">
    <heade class="heade">
      <view class="left" slot="left">
        <image src="../../../static/retrun.png" @click="back" mode=""></image>
      </view>
      <view class="center" slot="center"> Orders details </view>
      <view class="right" slot="right"></view>
    </heade>
    <view v-if="list" class="marginTop">
      <view class="docTop">
        <view class="top_box">
           <view class="timeLf" v-if="list.timeLeft">
            <view class="top2">{{ countdown }}</view>
            <view class="top1">Remaining upload voucher time</view>

          </view>
          <view class="top_box_top">
            <view class="top1">OrderId</view>
            <view class="top2">{{ list.payOrderId }}</view>
          </view>
          <view class="top_box_top">
            <view class="top1">Status</view>
            <view class="top2">{{ list.statusA }}</view>
          </view>

        </view>
        <view class="kiss">
          <view class="title">Mission information</view>
          <view class="Ubox1">
            <view class="li1">
              <view class="li2">USDT Amount</view>
              <view class="li3">≈{{ list.totalAmount }}</view>
            </view>
            <view class="li1">
              <view class="li2">Rate</view>
              <view class="li3">
                {{ list.userRatio + "(" + list.currency + "/USDT" + ")" }}
              </view>
            </view>

            <view class="li1">
              <view class="li2">Receivable INR Amount (₹)</view>
              <view class="li3">≈{{ list.totalLocalAmount }}</view>
            </view>
          </view>
        </view>

        <view class="kiss">
          <view class="title">Order Information</view>
          <view class="Ubox1">
            <view class="li1">
              <view class="li2">Sell USDT Amount</view>
              <view class="li3" style="color: red">≈{{ list.amount }}</view>
            </view>
            <view class="li1">
              <view class="li2">Receivable INR Amount (₹)</view>
              <view class="li3">
                <view class="li3" style="color: red"
                  >≈{{ list.localAmount }}</view
                >
              </view>
            </view>
            <view class="li1">
              <view class="li2">Rate</view>
              <view class="li3" style="color: red"
                >≈{{
                  list.userRatio + "(" + list.currency + "/USDT" + ")"
                }}</view
              >
            </view>
            <view class="li1">
              <view class="li2">Create Time</view>
              <view class="li3">{{ list.createTime }}</view>
            </view>

            <view class="li1">
              <view class="li2">Update Time</view>
              <view class="li3">{{ list.updateTime }}</view>
            </view>

            <view class="li1" v-if="list.delayTimes > 0">
              <view class="li2">Delay Times</view>
              <view class="li3">{{ list.delayTimes }}</view>
            </view>

            <view class="li1" v-if="list.delayTimes > 0">
              <view class="li2">Delay reason</view>
              <view class="li3">{{ list.delayReason }}</view>
            </view>
          </view>
        </view>

        <view class="kiss">
          <view class="title">Account information</view>
          <view class="Ubox1">
            <view class="li1">
              <view class="li2">UPI Address</view>
              <view class="li3">
                <view class="li3">{{ list.bankCard }}</view>
              </view>
            </view>

            <!-- <view class="li1">
              <view class="li2">IFSC</view>
              <view class="li3">{{ list.ifsc }}</view>
            </view>

            <view class="li1">
              <view class="li2">User Name</view>
              <view class="li3">{{ list.userName }}</view>
            </view> -->
          </view>
        </view>
      </view>

      <view class="ysmain ysmain2" v-if="list.payProofUrlArray">
        <view class="bclis"> Transfer voucher </view>
        <block>
          <view class="lets">
            <view class="img">
              <image
                v-for="(item2, index2) in list.payProofUrlArray"
                :src="item2"
                @click="bigimg(index2)"
                mode=""
                :key="index2"
              ></image>
            </view>
            <view> {{ list.payProofDesc }}</view>
          </view>
        </block>
      </view>

      <view class="ysmain ysmain2" v-if="list.userPayProofUrlArray">
        <view class="bclis"> My collection voucher</view>
        <block>
          <view class="lets">
            <view class="img">
              <image
                v-for="(item3, index3) in list.userPayProofUrlArray"
                :src="item3"
                @click="bigimg3(index3)"
                mode=""
                :key="index3"
              ></image>
            </view>
            <view> {{ list.payProofDesc }}</view>
          </view>
        </block>
      </view>

      <view class="ysmain ysmain2" v-if="list.status == 6">
        <view class="bclis"> Reason for freezing </view>
        <block>
          <view class="lets"> </view>
        </block>
      </view>
      <u-modal
        :show="isshow"
        ref="uModal"
        :showConfirmButton="is"
        :showCancelButton="is"
      >
        <view class="dia2">
          <view class="dia_p1">
            <view class="dia_title">Collection extension application</view>
            <u--input
              placeholder="Please enter the delay reason"
              border="surround"
              v-model="value"
            >
            </u--input>
            <view class="dia_title" style="color: red"
              >Automatic extension of 12 hours after application</view
            >
          </view>
          <view class="succbtn">
            <button
              class="succbtn_p1"
              :loading="loading"
              :disabled="loading"
              @click="haveM"
            >
              confirm
            </button>
            <button class="succbtn_p2 succbtn_p1" @click="cancel">
              Cancel
            </button>
          </view>
        </view>
      </u-modal>

      <u-modal
        :show="show"
        ref="uModal"
        :showConfirmButton="is"
        :showCancelButton="is"
      >
        <view class="dia">
          <view class="dia_p1">
            <view class="dia_title">Upload collection voucher</view>
            <!-- <a @click="upload">上传图片凭证</a> -->
            <view class="up" @click="addImage">
              <image src="@/static/up.png" />
              <p>Upload</p>
            </view>

            <view class="view" v-if="fileList1.length == 0">
              <view class="view_lf">
                <p>Example</p>
                <image src="@/static/shili.png" />
              </view>
              <view class="view_rt">
                Please <span> &#12288;upload &#12288;</span> your
                <span>&#12288;collection voucher &#12288;</span>. If you don't
                upload it, it may affect your reputation points and reduce the
                number of distribution orders
              </view>
            </view>
            <view class="dia_img" v-else>
              <div
                class="dia_img_box"
                v-for="(item, index) in fileList1"
                :key="index"
              >
                <image @click="bigimg2(index)" :src="item"> </image>
                <p @click="del(index)">del</p>
              </div>
            </view>
          </view>
          <view class="succbtn">
            <button
              class="succbtn_p1"
              :loading="imgloading"
              :disabled="imgloading"
              @click="haveA"
            >
              confirm
            </button>
            <button class="succbtn_p2 succbtn_p1" @click="cancelUp">
              Cancel
            </button>
          </view>
        </view>
      </u-modal>

      <view class="btn" @click="totwo" v-if="list.status == 0">取消</view>
        <view
        class="btn3"
        @click="show = true"
       v-if="list.status == 1 || list.status == 2"
        >打款</view>
      <view class="btntwo">
        <view
          class="btn btn2"
          @click="show = true"
          v-if="
            (list.status == 2 || list.status == 1) && !list.userPayProofUrlArray
            "
          >Confirm receipt</view
        >
        <view
          class="btn btn2"
          @click="isshow = true"
          style="background-color: #fff; color: blue; border: 1px solid blue"
          v-if="list.status == 2 && list.goodsType == 1 && list.delayTimes < 3"
        >
          Delay</view
        >
      </view>
      <u-loading-page :loading="isloading"></u-loading-page>
    </view>
  </view>
</template>

<script>
import {
  order_userOrderDetail,
  order_confirmCollection,
  order_cancelOrder,
  order_orderDelay,
  order_uploadPayProof,
  common_uploadFile,
} from "@/common/api";
import heade from "@/components/heade.vue";
export default {
  props: {
    focus: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      id: "",
      list: [],
      show: false,
      value: "",
      isshow: false,
      bankId: "",
      bankName: "",
      isloading: false,
      loading: false,
      isshowsure: false,
      imgloading: false,
      is: false,
      countdown: "00:00:00",
      fileList1: [],
      type: "",
    };
  },
  onLoad(options) {
    (this.id = options.id),
      (this.type = options.type),
      (this.bankId = options.bankId),
      (this.bankName = options.bankName);
    this.isloading = true;
  },
  async onShow() {
    await this.getList();
    // console.log(this.list.timeLeft);
    if (this.list.timeLeft) {
      let time = await this.list.timeLeft;
      // console.log(this.list);
      let timer = setInterval(() => {
        if (time > 0) {
          time = time - 1;
          this.countdown = this.sy(time);
          // console.log(this.countdown);
        } else {
          this.countdown = "00:00:00";
          clearInterval(timer);
        }
      }, 1000);
    }
  },
  computed: {},
  components: {
    heade,
  },
  watch: {},
  methods: {
    navto() {
      uni.navigateTo({
        url: `../../bank/bank_manage?id=${this.id}&type=order`,
      });
    },
    cancelUp() {
      this.show = false;
    },
    bigimg(index) {
      console.log(index);
      uni.previewImage({
        urls: this.list.payProofUrlArray,
        current: index,
      });
    },
    bigimg3(index) {
      uni.previewImage({
        urls: this.list.userPayProofUrlArray,
        current: index,
      });
    },
    bigimg2(index) {
      uni.previewImage({
        urls: this.fileList1,
        current: index,
      });
    },
    del(index) {
      this.fileList1.splice(index, 1);
    },
    getList() {
      return order_userOrderDetail(this.id).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.data;
          if (this.list) {
            if (this.list.status == 1) {
              this.list.statusA = "Waiting for Payment";
            } else if (this.list.status == 2) {
              this.list.statusA = "Waiting for confirmation";
            } else if (this.list.status == 3) {
              this.list.statusA = "In payment";
            } else if (this.list.status == 4) {
              this.list.statusA = "completed";
            } else if (this.list.status == 5) {
              this.list.statusA = "Deferred confirmation";
            } else if (this.list.status == 6) {
              this.list.statusA = "Frozen";
            } else if (this.list.status == 7) {
              this.list.statusA = "Cancelled";
            }
          }
          console.log(this.list.status);
          this.isloading = false;
        }
      });
    },
    onPullDownRefresh() {
      let _self = this;
      this.isloading = true;
      setTimeout(function () {
        uni.stopPullDownRefresh(); //停止当前页面下拉刷新
        _self.getList();
      }, 500);
    },

    back() {
      if (this.type == "order") {
        uni.navigateTo({
          url: "./order",
        });
      } else if (this.type == "tg") {
        uni.switchTab({
          url: "/pages/index/index",
        });
      } else {
        uni.switchTab({
          url: `/pages/order/order`,
        });
      }
    },
    //用户取消
    totwo() {
      order_cancelOrder({
        payOrderId: this.id,
      }).then((res) => {
        if (res.data.code == 200) {
          uni.navigateTo({
            url: "./order",
          });
        }
      });
    },
    //确认收款
    submit(val) {
      this.loading = true;
      if (val == 1) {
        order_confirmCollection({
          payOrderId: this.list.payOrderId,
          goodsId: this.list.goodsId,
          password: this.value.replace(/[, ]/g, ""),
        })
          .then((res) => {
            if (res.data.code == 200) {
              uni.showToast({
                title: "successful",
                icon: "none",
              });
              uni.switchTab({
                url: `/pages/order/order`,
              });
            }
            this.loading = false;
          })
          .catch((err) => {
            this.loading = false;
          });
      }
    },
    //关闭弹出层
    cancel() {
      this.isshow = false;
      this.isshowsure = false;
      this.value = "";
    },
    //延期确认按钮
    haveM() {
      this.loading = true;
      order_orderDelay({
        payOrderId: this.list.payOrderId,
      })
        .then((res) => {
          if (res.data.code == 200) {
            uni.showToast({
              title: "successful",
              icon: "none",
            });
            uni.switchTab({
              url: `/pages/order/order`,
            });
          }
          this.loading = false;
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    //打款
    haveA() {
      this.imgloading = true;
      order_uploadPayProof({
        payOrderId: this.list.payOrderId,
        payProofUrl: this.fileList1,
        // payProofUrl: ["https://cdn.uviewui.com/uview/album/1.jpg"],
      })
        .then((res) => {
          if (res.data.code == 200) {
            this.fileList1 = "";
            this.show = false;
            this.getList();
          }
          this.imgloading = false;
        })
        .catch((err) => {
          uni.showToast({
            title: err.message,
            icon: "none",
          });
          this.imgloading = false;
        });
    },
    upload() {
      // common_uploadFile({
      // })
    },

    addImage() {
      var that = this;
      // 从本地相册选择图片或使用相机拍照。

      uni.chooseImage({
        count: 1, //最多可以选择的图片张数，默认9
        //album 从相册选图，camera 使用相机，默认二者都有。
        sourceType: ["album"],
        success: function (res) {
          //获取图片信息。
          uni.getImageInfo({
            src: res.tempFilePaths[0],
            success: function (image) {
              that.src = res.tempFilePaths[0];
              console.log(that.src); //打印出图片信息,在浏览器上打开就是你上传的图片
              //将本地资源上传到开发者服务器，客户端发起一个 POST 请求，其中 content-type 为 multipart/form-data
              uni.uploadFile({
                //开发者服务器 url

                url: "http://sparta-biz-app.xxtd1.com/h5/common/uploadFile",
                //获取要上传文件资源的路径。
                filePath: res.tempFilePaths[0],
                //文件对应的 key , 开发者在服务器端通过这个 key 可以获取到文件二进制内容
                name: "file",
                //HTTP 请求 Header, header 中不能设置 Referer。
                header: {
                  token: uni.getStorageSync("token"),
                },
                //成功的回调
                success: (uploadFileRes) => {
                  //获取图片信息 网站域名 + res1.data.url就是一个图片的完整路径了
                  if (that.fileList1.length < 4) {
                    var res1 = JSON.parse(uploadFileRes.data);
                    console.log(res1);
                    that.fileList1.push(res1.data.url);
                    console.log(that.fileList1);
                  }
                },
              });
            },
          });
        },
      });
    },
    sy(time) {
      var minute = parseInt(time / 60);
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      var second = parseInt(time % 60);
      if (second.toString().length == 1) {
        second = "0" + second;
      }
      let result = "00:" + minute + ":" + second;
      return result;
    },
  },
};
</script>

<style lang="scss" scoped>
/* page {
		background: url(http://www.scgyly.com/images/ybg.svg);
		background-position: top center;
		background-repeat: no-repeat;
		background-size: 100%;
	} */
.page {
  padding-top: 88upx;
  background: #f5f5f9;
}

.ysmain {
  padding-bottom: 40upx;
}

.uni-uploader__file {
  position: relative;
  margin: 4px !important;
}

.bclis {
  line-height: 50px;
  margin-top: 24upx;
  padding-left: 4%;
  border-top: 10px solid #e5e5e5;
  box-sizing: border-box;
  font-size: 32upx;
  font-weight: bold;
  color: #777;
}

.lets {
  width: 94%;
  margin: 0upx auto;
  position: relative;
  padding-bottom: 40upx;
  box-sizing: border-box;

  .img {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
  }

  image {
    width: 45%;
    display: block;
    height: 240upx;
    margin: 0 0 20upx 0;
  }
}

.kiss {
  margin: 0upx auto;
  padding: 0 32upx;
  padding-top: 32upx;

  padding-bottom: 16upx;
}

.btn {
  width: 40%;
  height: 80upx;
  background-color: #666;
  color: #fff;
  text-align: center;
  line-height: 80upx;
  margin: auto;
}

.btntwo {
  position: fixed;
  bottom: 0;
  width: 100%;
  display: flex;
}

.btn2 {
  width: 50%;
  height: 80upx;
  background-color: blue;
  color: #fff;
  text-align: center;
  line-height: 80upx;
  margin: auto;
}

.Ubox1 {
  margin-top: 22upx;
}

.li1 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25upx;
  .li2 {
    font-size: 24upx;
    font-family: Regular;
    font-weight: 400;
    color: #595959;
  }
  .li3 {
    font-size: 28upx;
    font-family: DIN-Medium;
    font-weight: 500;
    color: #262626;
  }
}
.dia {
  width: 100%;
  height: 1100upx;
  position: relative;
  .dia_p2 {
    display: flex;
    justify-content: space-between;
  }
  .u-input {
    background: #fff;
  }
  .dia_p1 {
    .dia_title {
      text-align: center;
      margin-bottom: 20upx;
    }
  }
  .dia_img {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    .dia_img_box {
      width: 112upx;
      text-align: center;
      margin-bottom: 14upx;
      &:nth-child(2) {
        margin: 0 120upx;
      }
      p {
        margin-top: 14upx;
        padding: 16upx 20upx;
        font-size: 28upx;
        font-family: SF UI Text-Medium, SF UI Text;
        font-weight: 500;
        color: #ffffff;
        line-height: 28upx;
        background: #033fff;
        border-radius: 4px 4px 4px 4px;
      }
    }
    image {
      width: 112upx;
      height: 181upx;
      display: block;
      margin-right: 10upx;
    }
  }
}

::v-deep {
  .u-modal__content {
    height: 400upx;
  }
}

.box1_content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  .li2 {
    font-size: 24upx;
    font-family: Regular;
    font-weight: 400;
    color: #595959;
  }
  .li3 {
    font-size: 28upx;
    font-family: DIN-Medium;
    font-weight: 500;
    color: #262626;
  }
}

.box1_account {
  padding: 30upx;
  border: 1px solid #000;
}

.ysmain2 {
  margin-bottom: 80upx;
}

.btn3 {
  width: 100%;
  height: 80upx;
  background-color: #666;
  color: #fff;
  text-align: center;
  line-height: 80upx;
  margin: 40upx auto 0;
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
  height: 176upx;
  padding-top: 88upx;
  z-index: 999;
  top: 0;
}
.marginTop {
  margin-top: 108upx;
}
.top_box {
  padding: 32upx;
  border-bottom: 1px solid #ededed;
  .top_box_top {
    display: flex;
    justify-content: space-between;
    .top1 {
      font-size: 28upx;
      font-family: Medium;
      font-weight: 500;
      color: #595959;
    }
    .top2 {
      font-size: 28upx;
      font-family: Medium;
      font-weight: 500;
      color: #222222;
    }
  }
}
.docTop {
  background-color: #fff;
}
.u-input {
  height: 120upx;
  margin-top: 40upx;
}
.succbtn {
  display: flex;
  justify-content: space-between;

  position: absolute;
  bottom: 40upx;
  .succbtn_p1 {
    width: 240upx;
    height: 86upx;
    line-height: 86upx;
    text-align: center;
    color: #ffffff;
    background: #033fff;
    border-radius: 8upx;
    opacity: 1;
  }
  .succbtn_p2 {
    background: #f2f2f2;
    margin-left: 80upx;
    color: #033fff;
  }
}
::v-deep {
  .u-popup__content {
    width: 702upx;
    top: -80upx;
    border-radius: 3px !important;
  }
  .u-modal {
    width: 702upx !important;
    position: relative;

    .u-input {
      height: 100upx;
    }
    .u-modal__content {
      height: 100%;
    }
  }
  .u-line {
    border: none !important;
  }
}
.up {
  width: 114upx;
  text-align: center;
  margin-bottom: 20upx;
  image {
    width: 114upx;
    height: 114upx;
  }
}
.view {
  display: flex;
  .view_lf {
    width: 230upx;
    margin-right: 40upx;
    p {
      font-size: 32upx;
      font-family: Bold;
      font-weight: bold;
      color: #ff0000;
      line-height: 32px;
    }
    image {
      width: 230upx;
      height: 372upx;
    }
  }
  .view_rt {
    padding-top: 70upx;
    font-size: 24upx;
    font-family: SF UI Display-Medium, SF UI Display;
    font-weight: 500;
    line-height: 1.5;
    color: #585858;
    span {
      color: red;
    }
  }
}
.dia2 {
  height: 600upx;
}
.timeLf{
  text-align: center;
  .top2{
    font-size: 48upx;
font-family: DIN-Medium, DIN;
font-weight: 500;
color: #033FFF;
line-height: 48upx;
margin-bottom: 24upx;
  }
  .top1{
    font-size: 24upx;
font-family: Medium, SF UI Text;
font-weight: 500;
color: #595959;
line-height: 24upx;
margin-bottom: 48upx;
  }
}
</style>
