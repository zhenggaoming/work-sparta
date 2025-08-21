<template>
  <view class="security-questions-container animated fadeIn fast">
    <!-- 头部 -->
<!--    <view class="header">
      <view class="back-icon" @click="goBack">‹</view>
      <text class="header-title">Security Questions</text>
    </view> -->
	
	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
	    <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Security Questions</view>
	</view>

    <!-- 安全问题表单 -->
    <view class="security-form">
      <view class="form-item">
        <text class="item-label">Question 1</text>
        <picker
          mode="selector"
          :range="securityQuestions"
          @change="onQuestionChange(0, $event)"
        >
          <view class="picker">
            {{ selectedQuestions[0] || 'Select a question' }}
            <text class="picker-icon">▼</text>
          </view>
        </picker>
        <input
          class="input"
          type="text"
          placeholder="Your answer"
          v-model="answers[0]"
        />
      </view>

      <view class="form-item">
        <text class="item-label">Question 2</text>
        <picker
          mode="selector"
          :range="securityQuestions"
          @change="onQuestionChange(1, $event)"
        >
          <view class="picker">
            {{ selectedQuestions[1] || 'Select a question' }}
            <text class="picker-icon">▼</text>
          </view>
        </picker>
        <input
          class="input"
          type="text"
          placeholder="Your answer"
          v-model="answers[1]"
        />
      </view>

      <view class="form-item">
        <text class="item-label">Question 3</text>
        <picker
          mode="selector"
          :range="securityQuestions"
          @change="onQuestionChange(2, $event)"
        >
          <view class="picker">
            {{ selectedQuestions[2] || 'Select a question' }}
            <text class="picker-icon">▼</text>
          </view>
        </picker>
        <input
          class="input"
          type="text"
          placeholder="Your answer"
          v-model="answers[2]"
        />
      </view>

      <view class="submit-btn" @click="submitSecurityQuestions">
        <text>Save Security Questions</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      securityQuestions: [
        "What is your mother's maiden name?",
        "What was the name of your first pet?",
        "What is the name of your favorite teacher?",
        "What city were you born in?",
        "What is your favorite book?",
      ],
      selectedQuestions: ["", "", ""], // 选中的安全问题
      answers: ["", "", ""], // 用户输入的答案
    };
  },
  methods: {
    // 返回上一页
    goBack() {
      uni.navigateBack();
    },
    // 选择安全问题
    onQuestionChange(index, e) {
      this.selectedQuestions[index] = this.securityQuestions[e.detail.value];
    },
    // 提交安全问题
    submitSecurityQuestions() {
      if (
        this.selectedQuestions.some((q) => !q) ||
        this.answers.some((a) => !a)
      ) {
        uni.showToast({
          title: "Please complete all questions and answers",
          icon: "none",
        });
        return;
      }

      // 模拟保存成功
      uni.showToast({
        title: "Security questions saved successfully",
        icon: "success",
      });
      setTimeout(() => {
        this.goBack();
      }, 1500);
    },
  },
};
</script>

<style lang="scss">
page {
  background: #f5f7fa;
}

.security-questions-container {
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

  .security-form {
    margin-top: 100upx;
    padding: 30upx;
    background: #fff;
    border-radius: 24upx;
    box-shadow: 0 4upx 12upx rgba(0, 0, 0, 0.1);

    .form-item {
      margin-bottom: 40upx;

      .item-label {
        font-size: 28upx;
        font-weight: bold;
        color: #333;
        margin-bottom: 20upx;
        display: block;
      }

      .picker {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20upx;
        background: #f5f7fa;
        border-radius: 12upx;
        font-size: 28upx;
        color: #333;

        .picker-icon {
          font-size: 24upx;
          color: #999;
        }
      }

      .input {
        width: 100%;
        padding: 20upx;
        background: #f5f7fa;
        border-radius: 12upx;
        font-size: 28upx;
        color: #333;
		height: 80upx;
        margin-top: 20upx;
      }
    }

    .submit-btn {
      background: #007aff;
      padding: 20upx;
      border-radius: 50upx;
      text-align: center;
      font-size: 28upx;
      color: #fff;
      margin-top: 40upx;
    }
  }
}
</style>