<template>
  <view class="about-container animated fadeIn fast">
    <!-- 头部 -->
	
	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
	    <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">About Us</view>
	</view>

    <!-- 关于我们内容 -->
    <view class="about-content">
      <view class="about-card">
        <view class="about-item">
          <text class="item-icon">🏢</text>
          <text class="item-title">Our Company</text>
          <text class="item-description">
            We are a leading technology company dedicated to providing innovative solutions for our users. Our mission is to make your life easier and more efficient through cutting-edge technology.
          </text>
        </view>

        <view class="about-item">
          <text class="item-icon">🎯</text>
          <text class="item-title">Our Mission</text>
          <text class="item-description">
            Our mission is to empower individuals and businesses by delivering reliable, secure, and user-friendly products that solve real-world problems.
          </text>
        </view>

        <view class="about-item">
          <text class="item-icon">🌟</text>
          <text class="item-title">Our Values</text>
          <text class="item-description">
            We believe in integrity, innovation, and customer satisfaction. These values guide everything we do, from product development to customer support.
          </text>
        </view>

        <view class="about-item">
          <text class="item-icon">📞</text>
          <text class="item-title">Contact Us</text>
          <text class="item-description">
            If you have any questions or feedback, feel free to reach out to us at:
            <text class="contact-info">support@example.com</text>
          </text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    // 返回个人中心页面
    goBack() {
      uni.navigateBack();
    },
  },
};
</script>

<style lang="scss">
page {
  background: #f5f7fa;
}

.about-container {
  padding: 20upx;

/* 统一的基础Header样式 */
.header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: #fff;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
  height: 60px;
  
  .header-left {
    position: absolute;
    left: 20px;
    display: flex;
    align-items: center;
  }
  
  .header-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    text-align: center;
  }
  
  /* 渐变色背景变体 */
  &.gradient-bg {
    background: linear-gradient(135deg, #007aff, #00c6ff);
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
    box-shadow: 0 4px 12px rgba(0, 122, 255, 0.2);
    
    .header-title {
      color: #fff;
    }
  }
}

  .about-content {
    margin-top: 80upx;

    .about-card {
      background: #fff;
      border-radius: 24upx;
      padding: 40upx 30upx;
      box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

      .about-item {
        margin-bottom: 40upx;

        .item-icon {
          font-size: 60upx;
          margin-bottom: 20upx;
          display: block;
          text-align: center;
        }

        .item-title {
          font-size: 32upx;
          font-weight: bold;
          color: #333;
          text-align: center;
          margin-bottom: 20upx;
        }

        .item-description {
          font-size: 24upx;
          color: #666;
          text-align: center;
          line-height: 1.6;

          .contact-info {
            font-weight: bold;
            color: #007aff;
          }
        }
      }
    }
  }
}
</style>