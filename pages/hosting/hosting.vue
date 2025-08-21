<template>
  <view class="boxAll">
	  <heade class="heade">
	  	<view class="left" slot="left">
	  		<!-- <image src="../../../static/back2.png" @click="back" mode=""></image> -->
	  	</view>
	  	<view class="center" slot="center">
	  		托管
	  	</view>
	  </heade>
    <view class="box_top">
      <view>余额:{{ list.balance }}</view>
      <view>充值</view>
    </view>
    <view class="unbalance"> 冻结余额：{{ list.unbalance }} </view>

    <view>
      <u-button text="托管" type="primary" @click="navto"></u-button>
    </view>
    <!-- <button @click="navto()">选择收款账户</button> -->

    <view class="list">
    	<view class="li" v-for="item,index in data" :key="index">
    		<view class="li_box1">
    			<view >
    				托管U数量:{{item.trustAmount}}
    			</view>
				<view>
					剩余U数量:{{item.trustSurplusAmount}}
				</view>
    		</view>
			<view class="li_box1">
				<view >
				   兑换比例:{{item.ratio}}
				</view>
				<view>
					佣金比例:{{item.userRate}}%
				</view>
			</view>
		<view class="li_box1">
			<view >
			   创建时间:{{item.createTime}}
			</view>
			<view @click="todetails(item.id)" style="color: #007AFF;">
				详情
			</view>
		</view>
				
    	</view>
    </view>
  </view>
</template>

<script>
import { user_getUserDetail,trust_userTrustRecordPage } from "@/common/api.js";
	import heade from '@/components/heade.vue'
export default {
  data() {
    return {
      show: false,
      isshow: false,
      list: [],
      inputValue: "",
	  data:[]
    };
  },
 async onShow() {
   await user_getUserDetail().then((res) => {
      if (res.data.code == 200) {
        this.list = res.data.data;
        this.list.keyong = this.list.balance - this.list.unbalance;
      }
    });
	
	await trust_userTrustRecordPage({
		pageNo:1,
		pageSize:10
	}).then(res=>{
		console.log(res)
		this.data = res.data.data.records
	})
  },components: {
			heade
		},
  methods: {
    confirm() {},
   back(){
	   uni.switchTab({
	   	url:'/pages/index/index'
	   })
   },
    navto() {
      uni.navigateTo({
        url: `./hosting_second`,
      });
    },
	todetails(id){
		uni.navigateTo({
		url: `./hosting_details?id=${id}`
		})
	}
  },
};
</script>

<style lang="scss" scoped>
.boxAll {
  .box_top {
    display: flex;
    justify-content: space-between;
  }
}
.list{
	margin-top: 50upx;
	.li{
		border: 1px solid #eee;
		margin-bottom: 20upx;
		.li_box1{
 			display: flex;
  justify-content: space-between;
		}
	}
}

	.center {
		width: 33%;
		text-align: center;
		color: #fff;
	}

	.left {
		width: 33%;

		image {
			width: 40upx;
			height: 40upx;
		}
	}
	
</style>
