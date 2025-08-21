<template>
    <view class="container">
        <view v-if="list" class="task-detail-container">
            <!-- 顶部卡片 -->
            <view class="task-header-card">
                <view class="task-id">
                    <text class="task-id-label">任务ID</text>
                    <text class="task-id-value">{{list.goodsId}}</text>
                </view>
                <view class="task-summary">
                    <view class="summary-item">
                        <text class="summary-label">任务数量</text>
                        <text class="summary-value">{{list.totalLocalAmount}} {{list.currency}}</text>
                    </view>
                    <view class="summary-item">
                        <text class="summary-label">佣金比例</text>
                        <text class="summary-value">{{list.ratio}}%</text>
                    </view>
                    <view class="summary-item highlight">
                        <text class="summary-label">预计可得积分</text>
                        <text class="summary-value">{{list.inHandAmount}} Points</text>
                    </view>
                </view>

                <view class="task-timeline">
                    <view class="timeline-item">
                        <u-icon name="clock" size="14" color="#999"></u-icon>
                        <text class="timeline-text">创建时间: {{formatTime(list.createTime)}}</text>
                    </view>
                    <view class="timeline-item">
                        <u-icon name="hourglass" size="14" color="#999"></u-icon>
                        <text class="timeline-text">剩余时间: {{countdownText}}</text>
                    </view>
                </view>
            </view>
            
            <!-- 资金账户信息 -->
            <view class="info-card">
                <view class="card-title">
                    <u-icon name="account" size="16" color="#FF5A5F"></u-icon>
                    <text>资金账户信息</text>
                </view>
                <view class="info-item">
                    <text class="info-label">可用余额</text>
                    <text class="info-value">{{list.ableBalance}} {{list.currency}}</text>
                </view>
                <view class="info-item">
                    <text class="info-label">冻结金额</text>
                    <text class="info-value">{{list.unbalance}} {{list.currency}}</text>
                </view>
            </view>
            
            <!-- 打款账户信息 -->
            <view class="info-card">
                <view class="card-title">
                    <u-icon size="16" color="#FF5A5F"></u-icon>
                    <text>打款账户信息</text>
                </view>
                
                <view class="info-item">
                    <text class="info-label">银行名称</text>
                    <view class="info-value-container">
                        <text class="info-value">{{list.bankName}}</text>
                        <u-icon name="file-text" size="18" color="#999" @click="copyToClipboard(list.bankName, '银行名称')"></u-icon>
                    </view>
                </view>
                
                <view class="info-item">
                    <text class="info-label">银行卡号</text>
                    <view class="info-value-container">
                        <text class="info-value bank-card">{{formatBankCard(list.cardNum)}}</text>
                        <u-icon name="file-text" size="18" color="#999" @click="copyToClipboard(list.cardNum, '银行卡号')"></u-icon>
                    </view>
                </view>
                
                <view class="info-item">
                    <text class="info-label">IFSC</text>
                    <view class="info-value-container">
                        <text class="info-value">{{list.ifsc}}</text>
                        <u-icon name="file-text" size="18" color="#999" @click="copyToClipboard(list.ifsc, 'IFSC')"></u-icon>
                    </view>
                </view>
                
                <view class="info-item">
                    <text class="info-label">Remark</text>
                    <text class="info-value">{{list.remarks || '无'}}</text>
                </view>
            </view>
            
            <!-- 操作按钮 -->
            <view class="action-button" @click="totwo">
                <text>确认任务</text>
            </view>
            
            <u-loading-page :loading="loading"></u-loading-page>
        </view>
        
        <view v-else class="empty-state">
            <u-empty mode="data" icon="http://cdn.uviewui.com/uview/empty/data.png">
                <text class="empty-text">数据加载失败，请重试</text>
            </u-empty>
            <u-button type="primary" @click="reloadData">重新加载</u-button>
        </view>
    </view>
</template>

<script>
import {
    queryPlaceOrderParam,
    order_confirmOrder
} from '../../common/api'

export default {
    props: {
        focus: {
            type: Boolean,
            default: false
        },
    },
    data() {
        return {
            id: '',
            list: {
                mchBank: {
                    bankName: '',
                    bankId: '',
                    branchName: '',
                    cardNum: '',
                    ifsc: '',
                    remarks: '',
                }
            },
            loading: false,
            account: '',
            countdown: 0, // 剩余秒数
            countdownTimer: null
        }
    },
    computed: {
        countdownText() {
            if (this.countdown <= 0) return '已过期';
            
            const hours = Math.floor(this.countdown / 3600);
            const minutes = Math.floor((this.countdown % 3600) / 60);
            const seconds = this.countdown % 60;
            
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    },
    async onLoad(options) {
        this.id = options.id
        this.bankId = options.bankId
        this.bankName = options.bankName
        await this.loadData()
    },
    onShow() {
        this.account = JSON.parse(uni.getStorageSync('account'))
    },
    onUnload() {
        this.clearCountdown()
    },
    methods: {
        async loadData() {
            this.loading = true
            try {
                const res = await queryPlaceOrderParam(this.id)
                if (res.data.code == 200) {
                    this.list = res.data.data
                    // 初始化倒计时（假设createTime是任务开始时间，有效期24小时）
                    this.startCountdown(new Date(this.list.createTime).getTime() + 24 * 60 * 60 * 1000)
                }
            } catch (error) {
                console.error(error)
            } finally {
                this.loading = false
            }
        },
        
        startCountdown(endTime) {
            this.clearCountdown()
            const update = () => {
                const now = new Date().getTime()
                const diff = Math.floor((endTime - now) / 1000)
                this.countdown = Math.max(0, diff)
                
                if (this.countdown <= 0) {
                    this.clearCountdown()
                }
            }
            
            update()
            this.countdownTimer = setInterval(update, 1000)
        },
        
        clearCountdown() {
            if (this.countdownTimer) {
                clearInterval(this.countdownTimer)
                this.countdownTimer = null
            }
        },
        
        reloadData() {
            this.loadData()
        },
        
        formatTime(time) {
            if (!time) return '--'
            return new Date(time).toLocaleString()
        },
        
        formatBankCard(cardNum) {
            if (!cardNum) return '--'
            return cardNum.replace(/(\d{4})(?=\d)/g, '$1 ')
        },
        
        copyToClipboard(text, label) {
            if (!text) {
                uni.showToast({
                    title: `没有可复制的${label}`,
                    icon: 'none'
                });
                return;
            }
            
            uni.setClipboardData({
                data: text,
                success: () => {
                    uni.showToast({
                        title: `Copied`,
                        icon: 'success'
                    });
                },
                fail: () => {
                    uni.showToast({
                        title: `复制${label}失败`,
                        icon: 'none'
                    });
                }
            });
        },
        
        async totwo() {
            try {
                const res = await order_confirmOrder({
                    amount: this.value * 100,
                    goodsId: this.list.goodsId,
                    mchId: this.list.mchId,
                    userBankId: this.account.id,
                })
                
                if (res.data.code == 200) {
                    uni.showToast({
                        title: '任务确认成功',
                        icon: 'success'
                    })
                    setTimeout(() => {
                        uni.switchTab({
                            url: '/pages/order/order'
                        })
                    }, 1500)
                }
            } catch (error) {
                console.error(error)
                uni.showToast({
                    title: '操作失败，请重试',
                    icon: 'none'
                })
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.container {
    padding: 20rpx;
    background-color: #f7f7f7;
    min-height: 100vh;
    padding-bottom: 120rpx;
}

.task-detail-container {
    display: flex;
    flex-direction: column;
    gap: 24rpx;
}

/* 顶部任务卡片 */
.task-header-card {
    background: linear-gradient(135deg, #ffffff, #f9f9f9);
    border-radius: 16rpx;
    padding: 32rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.task-id {
    display: flex;
    align-items: center;
    margin-bottom: 24rpx;
    padding-bottom: 24rpx;
    border-bottom: 1rpx solid #f0f0f0;
}

.task-id-label {
    font-size: 24rpx;
    color: #999;
    background-color: #f5f5f5;
    padding: 4rpx 12rpx;
    border-radius: 20rpx;
    margin-right: 16rpx;
}

.task-id-value {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
}

.task-summary {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24rpx;
    margin-bottom: 24rpx;
}

.summary-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16rpx;
    border-radius: 12rpx;
    background-color: #fafafa;
}

.summary-item.highlight {
    background-color: #fff8e6;
}

.summary-label {
    font-size: 24rpx;
    color: #666;
    margin-bottom: 8rpx;
}

.summary-value {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
}

.highlight .summary-value {
    color: #FF5A5F;
}

.task-timeline {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
}

.timeline-item {
    display: flex;
    align-items: center;
    font-size: 24rpx;
    color: #666;
}

.timeline-item .u-icon {
    margin-right: 8rpx;
}

/* 信息卡片 */
.info-card {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 32rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.card-title {
    display: flex;
    align-items: center;
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 24rpx;
    padding-bottom: 16rpx;
    border-bottom: 1rpx solid #f0f0f0;
}

.card-title .u-icon {
    margin-right: 12rpx;
}

.info-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx dashed #f0f0f0;
}

.info-item:last-child {
    border-bottom: none;
}

.info-label {
    font-size: 26rpx;
    color: #666;
}

.info-value {
    font-size: 26rpx;
    font-weight: 500;
    color: #333;
    text-align: right;
    max-width: 50%;
}

/* 修改后的复制按钮样式 */
.info-value-container {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12rpx;
    flex: 1;
    margin-left: 20rpx;
    max-width: 60%;
}

.info-value-container .u-icon {
    padding: 8rpx;
    border-radius: 50%;
    transition: all 0.2s;
    background-color: #f5f5f5;
    flex-shrink: 0;
}

.info-value-container .u-icon:active {
    background-color: #e0e0e0;
    transform: scale(0.9);
}

.bank-card {
    font-family: monospace;
    letter-spacing: 1rpx;
}

/* 操作按钮 */
.action-button {
    position: fixed;
    bottom: 40rpx;
    left: 40rpx;
    right: 40rpx;
    height: 88rpx;
    background: linear-gradient(90deg, #FF5A5F, #FF7D7F);
    border-radius: 44rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 32rpx;
    font-weight: bold;
    box-shadow: 0 8rpx 24rpx rgba(255, 90, 95, 0.3);
    transition: all 0.3s;
}

.action-button:active {
    transform: scale(0.98);
    opacity: 0.9;
}

/* 空状态 */
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 60vh;
}

.empty-text {
    font-size: 28rpx;
    color: #999;
    margin-top: 16rpx;
}

/* 响应式调整 */
@media (max-width: 480px) {
    .task-summary {
        grid-template-columns: 1fr;
    }
    
    .info-item {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .info-value,
    .info-value-container {
        max-width: 100%;
        text-align: left;
        justify-content: flex-start;
        margin-top: 8rpx;
        margin-left: 0;
    }
}
</style>