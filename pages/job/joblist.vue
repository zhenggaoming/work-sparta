<template>
    <view class="container animated fadeIn fast">
        <!-- 头部轮播 -->
        <view class="seckill-section m-t">
        </view>

        <!-- 任务列表 -->
        <view class="content animated fadeIn fast">
            <view class="search-con">
                <view class="search-list">
                    <block v-for="(item, index) in listData" :key="index">
                        <view class="task-card" @tap="ondoctTap(item.id)">
                            <!-- 任务状态 -->
                            <view class="task-status" :class="getStatusClass(item.goodsStatus)">
                                {{ getStatusText(item.goodsStatus) }}
                            </view>

                            <!-- 任务类型 -->
                            <view class="task-type">
                                {{ item.goodsType === 1 ? '购买任务' : '出售任务' }}:{{ item.id }}
                            </view>

                            <!-- 金额信息 -->
                            <view class="task-info">
                                <view class="info-item">
                                    <text class="label">法币总金额：</text>
                                    <text class="value">{{ formatAmount(item.totalLocalAmount) }}元</text>
                                </view>
                                <view class="info-item">
                                    <text class="label">佣金比例：</text>
                                    <text class="value">{{ formatRate(item.ratio) }}%</text>
                                </view>
                                <view class="info-item">
                                    <text class="label">预计到手佣金：</text>
                                    <text class="value">{{ formatAmount(item.inHandAmount) }}元</text>
                                </view>
                            </view>

                            <!-- 时间信息 -->
                            <view class="task-time">
                                <view class="info-item">
                                    <text class="label">创建时间：</text>
                                    <text class="value">{{ item.createTime }}</text>
                                </view>
                                <view class="info-item">
                                    <text class="label">剩余时间：</text>
                                    <text class="value highlight">{{
                                        formatSurplusTime(item.surplusTime, index)
                                        }}
                                    </text>
                                </view>
                            </view>
                        </view>
                    </block>
                </view>
            </view>

            <!-- 加载更多 -->
            <uni-load-more :status="status" :content-text="contentText"/>
        </view>
    </view>
</template>

<script>
import swiperTabHead from "components/user/swiper-tab-heads.vue";
import uniLoadMore from '@/components/uni-load-more/uni-load-more.vue';
import {h5GoodsPage} from '../../common/api';

export default {
    components: {
        swiperTabHead,
        uniLoadMore
    },
    data() {
        return {
            tabIndex: 0,
            tabBars: [
                // {name: "出售", id: "2"},
                {name: "购买", id: "1"}
            ],
            listData: [], // 任务列表数据
            status: 'more', // 加载状态
            contentText: {
                contentdown: 'Pull up to load more',
                contentrefresh: 'loading',
                contentnomore: 'No more'
            },
            timers: {} // 用于存储每个任务的倒计时定时器
        };
    },
    onShow() {
        this.getList(1); // 初始化加载任务列表
    },
    methods: {
        // 获取任务列表
        async getList(goodsType) {
            const res = await h5GoodsPage({goodsType, pageNo: 1, pageSize: 20});
            if (res.data.code === 200) {
                this.listData = res.data.data.records.map(item => {
                    // 如果 surplusTime 为空，默认设置为 300 秒
                    item.surplusTime = item.surplusTime || 300;
                    return item;
                });
                // 启动倒计时
                this.startTimers();
            }
        },

        // 启动倒计时
        startTimers() {
            this.listData.forEach((item, index) => {
                if (this.timers[index]) {
                    clearInterval(this.timers[index]); // 清除旧的定时器
                }
                this.timers[index] = setInterval(() => {
                    if (item.surplusTime > 0) {
                        item.surplusTime--; // 每秒减 1
                    } else {
                        clearInterval(this.timers[index]); // 倒计时结束，清除定时器
                    }
                }, 1000);
            });
        },

        // 格式化金额（分转元）
        formatAmount(amount) {
            return (amount / 1).toFixed(2);
        },
		
		// 格式化金额（元转分）
		formatRate(amount) {
		    return (amount * 100).toFixed(2);
		},

        // 格式化剩余时间
        formatSurplusTime(time, index) {
            if (!time) return '--';
            const hours = Math.floor(time / 3600);
            const minutes = Math.floor((time % 3600) / 60);
            const seconds = time % 60;
            return `${hours}小时${minutes}分钟${seconds}秒`;
        },

        // 获取任务状态文本
        getStatusText(status) {
            switch (status) {
                case 1:
                    return '下架';
                case 2:
                    return '发布中';
                case 3:
                    return '已完成';
                default:
                    return '未知状态';
            }
        },

        // 获取任务状态样式
        getStatusClass(status) {
            switch (status) {
                case 1:
                    return 'status-off';
                case 2:
                    return 'status-on';
                case 3:
                    return 'status-done';
                default:
                    return '';
            }
        },

        // 跳转到任务详情
        ondoctTap(id) {
            uni.navigateTo({
                url: `/pages/job/job_detail?id=${id}`
            });
        },

        // Tab 切换
        tabtap(index) {
            this.tabIndex = index;
            this.listData = [];
            this.getList(this.tabBars[index].id);
        }
    },
    beforeDestroy() {
        // 组件销毁时清除所有定时器
        Object.values(this.timers).forEach(timer => clearInterval(timer));
    }
};
</script>

<style lang="scss">
.container {
    background: #f9f9f9;
    padding: 20upx;
}

.task-card {
    background: #fff;
    border-radius: 16upx;
    padding: 20upx;
    margin-bottom: 30upx;
    box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

.task-status {
    font-size: 24upx;
    padding: 4upx 8upx;
    border-radius: 4upx;
    display: inline-block;
    margin-bottom: 10upx;

&.status-off {
     background: #ff4444;
     color: #fff;
 }
&.status-on {
     background: #4cd964;
     color: #fff;
 }
&.status-done {
     background: #888;
     color: #fff;
 }
}

.task-type {
    font-size: 28upx;
    font-weight: bold;
    color: #333;
    margin-bottom: 10upx;
}

.task-info, .task-time {
.info-item {
    display: flex;
    justify-content: space-between;
    font-size: 24upx;
    color: #666;
    margin-bottom: 8upx;

.label {
    color: #999;
}
.value {
    color: #333;
    font-weight: bold;

&.highlight {
     color: #ff4444; // 红色高亮
 }
}
}
}
}
</style>
