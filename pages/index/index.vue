<template>
    <view class="container animated fadeIn fast page">
        <!-- 头部 -->
        <heade class="heade">
            <view class="left" slot="left"> U XPres </view>
            <view class="center" slot="center"> </view>
            <view class="right" slot="right"></view>
        </heade>

        <!-- 标题区域 -->
        <view class="title_head_box">
			<view class="title_head_box_view">
				<view class="box_view">U Trusteeship</view>
				<image src="@/static/tuoguan.png" mode=""></image>
			</view>
			<view class="title_head_box_view2">
				U XPres one click hosting, easy part-time job
			</view>
        </view>

        <!-- 余额和冻结金额 -->
        <view class="content_box">
            <view class="box_top">
                <view class="box_top_p1">My Points</view>
                <view class="p">{{ list.balance }}</view>
            </view>
            <view class="unbalance">
                Amount Frozen: <span>{{ list.unbalance }}</span>
            </view>
            <view>
                <u-button
                        text="Trusteeship"
                        class="btn"
                        type="primary"
                        @click="navto"
                ></u-button>
            </view>
        </view>

        <!-- 托管列表 -->
        <view class="list">
            <view
                    class="li"
                    v-for="(item, index) in data"
                    :key="index"
                    @click="todetails(item.id)"
            >
                <view class="li_box1">
                    <view class="li_title">托管金额:</view>
                </view>
                <view class="li_box1 li_box2">
                    <view class="li_title2">{{ item.ratio }}</view>
                </view>
                <view class="li_box1 li_box4">
                    <view class="li_title">
                        Time: <span>{{ item.createTime }}</span>
                    </view>
                    <view style="color: #007aff">Details ></view>
                </view>
            </view>
        </view>
		
    </view>
</template>

<script>
import heade from "@/components/heade";
import { trust_userTrustRecordPage, user_getUserDetail,getNewbieTasks } from "@/common/api.js";

export default {
    data() {
        return {
            list: [],
            data: [],
            pageNo: 1,
            pageSize: 10
        };
    },
    async onShow() {
        let activate = JSON.stringify(uni.getStorageSync("activate"));
        this.pageNo = 1;
        if (activate != 1) {
            uni.showToast({
                title: "Account not active",
                icon: "none",
            });
            setTimeout(function () {
                uni.navigateTo({
                    url: "/pages/public/regiest/regiest3",
                });
            }, 2000);
        }

        if (uni.getStorageSync("account")) {
            uni.removeStorageSync("account");
        }
        this.getList();
        this.getList2();
    },
    components: {
        heade,
    },
    methods: {
        getList2() {
            return user_getUserDetail().then((res) => {
                if (res.data.code == 200) {
                    this.list = res.data.data;
                    this.list.keyong = this.list.balance - this.list.unbalance;
                }
            });
        },
        getList() {
            return trust_userTrustRecordPage({
                pageNo: this.pageNo,
                pageSize: this.pageSize,
            }).then((res) => {
                if (res.data.code == 200) {
                    if (res.data.data.records.length == 0) {
                        uni.showToast({
                            title: "No more data",
                            icon: "none",
                        });
                    }
                    if (this.pageNo != 1) {
                        this.data = this.data.concat(res.data.data.records);
                    } else {
                        this.data = res.data.data.records;
                    }
                }
            });
        },
        navto() {
            uni.navigateTo({
                url: `../hosting/hosting_second`,
            });
        },
        todetails(id) {
            uni.navigateTo({
                url: `../hosting/hosting_details?id=${id}`,
            });
        },
        onPullDownRefresh() {
            let _self = this;
            setTimeout(function () {
                uni.stopPullDownRefresh();
                _self.pageNo = 1;
                _self.data = [];
                _self.getList();
                _self.getList2();
            }, 500);
        },
        onReachBottom() {
            let _self = this;
            uni.showNavigationBarLoading();
            setTimeout(function () {
                _self.pageNo++;
                _self.getList();
                uni.hideNavigationBarLoading();
            }, 500);
        },
    }
};
</script>

<style lang="scss" scoped>
.container {
    margin-top: 88upx;
    background: linear-gradient(180deg, #ecf0fe 0%, #ffffff 100%);
    min-height: 100vh;
}

.left {
    font-size: 40upx;
    font-family: Heavy;
    font-weight: 800;
    color: #262626;
}

.heade {
    background: transparent;
    padding: 0 30upx;
}

.title_head_box {
    margin: 0 30upx;
    margin-top: 32upx;
    background: #fff;
    border-radius: 24upx;
    padding: 32upx;
    box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);
    .title_head_box_view {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .box_view {
            font-size: 44upx;
            font-family: Medium;
            font-weight: 500;
            color: #262626;
        }
        image {
            width: 44upx;
            height: 44upx;
        }
    }
    .title_head_box_view2 {
        margin-top: 24upx;
        font-size: 28upx;
        font-family: Regular;
        font-weight: 400;
        color: #595959;
    }
}

.content_box {
    margin: 20upx 32upx;
    padding: 40upx 32upx;
    background: #fff;
    border-radius: 24upx;
    box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);
    text-align: center;
    .box_top {
        text-align: center;
        .box_top_p1 {
            font-size: 36upx;
            font-family: Regular;
            font-weight: 400;
            color: #262626;
        }
        .p {
            font-size: 72upx;
            font-family: DIN-Bold;
            font-weight: bold;
            color: #033fff;
            margin-top: 20upx;
        }
    }
    .unbalance {
        margin-top: 12upx;
        font-size: 32upx;
        font-family: Regular;
        font-weight: 400;
        color: #505050;
        margin-bottom: 64upx;
        span {
            font-size: 36upx;
            font-family: DIN-Medium;
            font-weight: 500;
            color: #505050;
        }
    }
}

.btn {
    margin: 0 auto;
    width: 622upx;
    height: 100upx;
    background: linear-gradient(90deg, #033fff 0%, #007aff 100%);
    border-radius: 50upx;
    font-size: 32upx;
    font-family: Medium;
    font-weight: 500;
    color: #fff;
    box-shadow: 0 4upx 12upx rgba(3, 63, 255, 0.3);
    transition: transform 0.2s;
    &:active {
        transform: scale(0.95);
    }
}

.list {
    margin: 0 32upx;
    margin-top: 16upx;
    margin-bottom: 254upx;
    .li {
        padding: 40upx 32upx;
        background: #fff;
        border-radius: 24upx;
        margin-bottom: 20upx;
        box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);
        transition: transform 0.2s;
        &:active {
            transform: scale(0.98);
        }
        .li_box1 {
            display: flex;
            justify-content: space-between;
            .li_title {
                width: 48%;
                text-align: left;
                font-size: 24upx;
                font-family: Regular;
                font-weight: 400;
                color: #333333;
            }
            .li_title2 {
                font-size: 26upx;
                text-align: left;
                width: 48%;
                font-family: DIN-Medium;
                font-weight: 500;
                color: #505050;
            }
        }
        .li_box2 {
            border-bottom: 1px solid #ececec;
            margin-top: 16upx;
            padding-bottom: 20upx;
        }
        .li_box4 {
            height: 72upx;
            align-items: center;
            line-height: 72upx;
        }
    }
}

/* 新手任务弹窗样式 */
.task-popup {
	z-index: 9999 !important;
    width: 600rpx;
    padding: 30rpx;
    background-color: #fff;
    border-radius: 24rpx;
    
    .popup-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30rpx;
        
        .popup-title {
            font-size: 36rpx;
            font-weight: bold;
            color: #333;
        }
    }
    
    .task-list {
        .task-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20rpx 0;
            border-bottom: 1rpx solid #f5f5f5;
            
            &.completed {
                .task-title, .task-reward {
                    color: #999;
                }
            }
            
            .task-content {
                flex: 1;
                display: flex;
                flex-direction: column;
                
                .task-title {
                    font-size: 28rpx;
                    color: #333;
                    margin-bottom: 8rpx;
                }
                
                .task-reward {
                    font-size: 24rpx;
                    color: #ff6b00;
                }
            }
            
            .task-status {
                width: 120rpx;
                text-align: right;
                
                .task-action {
                    color: #007aff;
                    font-size: 24rpx;
                }
            }
            
            &:last-child {
                border-bottom: none;
            }
        }
    }
}
</style>

<style>
	page {
		background: #ecf0fe;
		height: 100%;
	}
</style>