<template>
  <view class="feedback-container animated fadeIn fast">
    <!-- 头部 -->
	
	<view class="header gradient-bg">
	  <view class="header-left" @click="goBack">
	    <uni-icons type="arrowleft" size="24" color="#fff"></uni-icons>
	  </view>
	  <view class="header-title">Feedback</view>
	</view>

    <!-- 反馈表单 -->
    <view class="feedback-form">
      <view class="form-item">
        <text class="item-label">Feedback Type</text>
        <picker
          mode="selector"
          :range="feedbackTypes"
          @change="onTypeChange"
        >
          <view class="picker">
            {{ selectedType }}
            <text class="picker-icon">▼</text>
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="item-label">Description</text>
        <textarea
          class="textarea"
          placeholder="Please describe your issue or suggestion"
          v-model="feedbackContent"
        ></textarea>
      </view>

      <view class="form-item">
        <text class="item-label">Contact Email</text>
        <input
          class="input"
          type="text"
          placeholder="Enter your email"
          v-model="contactEmail"
        />
      </view>

      <view class="form-item">
        <text class="item-label">Upload Screenshot (Optional)</text>
        <view class="upload-box" @click="uploadImage">
          <text class="upload-icon">📎</text>
          <text class="upload-text">Upload Image</text>
        </view>
        <view class="image-preview" v-if="imageUrl">
          <image :src="imageUrl" class="preview-image"></image>
          <text class="remove-image" @click="removeImage">×</text>
        </view>
      </view>

      <view class="submit-btn" @click="submitFeedback">
        <text>Submit Feedback</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      feedbackTypes: ["Bug Report", "Feature Request", "General Feedback"],
      selectedType: "Bug Report",
      feedbackContent: "",
      contactEmail: "",
      imageUrl: "",
    };
  },
  methods: {
    // 返回个人中心页面
    goBack() {
      uni.navigateBack();
    },
    // 选择反馈类型
    onTypeChange(e) {
      this.selectedType = this.feedbackTypes[e.detail.value];
    },
    // 上传图片
    uploadImage() {
      uni.chooseImage({
        count: 1,
        success: (res) => {
          this.imageUrl = res.tempFilePaths[0];
        },
      });
    },
    // 移除图片
    removeImage() {
      this.imageUrl = "";
    },
    // 提交反馈
    submitFeedback() {
      if (!this.feedbackContent) {
        uni.showToast({
          title: "Please enter feedback description",
          icon: "none",
        });
        return;
      }
      if (!this.contactEmail) {
        uni.showToast({
          title: "Please enter your email",
          icon: "none",
        });
        return;
      }

      // 模拟提交成功
      uni.showToast({
        title: "Feedback submitted successfully",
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

.feedback-container {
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

  .feedback-form {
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

      .textarea {
        width: 100%;
        height: 200upx;
        padding: 20upx;
        background: #f5f7fa;
        border-radius: 12upx;
        font-size: 28upx;
        color: #333;
      }

	.input {
	  width: 100%;
	  padding: 25upx 20upx;  /* 上下25upx，左右20upx */
	  margin: 15upx 0;       /* 上下15upx的间距 */
	  background: #f5f7fa;
	  border-radius: 12upx;
	  font-size: 28upx;
	  color: #333;
	  min-height: 80upx;     /* 设置最小高度，确保输入框足够大 */
	  box-sizing: border-box; /* 防止padding影响实际宽度 */
	}
      .upload-box {
        display: flex;
        align-items: center;
        padding: 20upx;
        background: #f5f7fa;
        border-radius: 12upx;
        font-size: 28upx;
        color: #333;

        .upload-icon {
          margin-right: 10upx;
        }

        .upload-text {
          color: #007aff;
        }
      }

      .image-preview {
        position: relative;
        margin-top: 20upx;

        .preview-image {
          width: 100%;
          height: 300upx;
          border-radius: 12upx;
        }

        .remove-image {
          position: absolute;
          top: 10upx;
          right: 10upx;
          font-size: 40upx;
          color: #ff5a5f;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
          width: 40upx;
          height: 40upx;
          text-align: center;
          line-height: 40upx;
        }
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