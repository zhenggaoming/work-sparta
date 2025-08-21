<script>
import { mapMutations } from 'vuex';
import { checkVersion } from "./common/api";

export default {
    methods: {
        ...mapMutations(['login']),

        /**
         * 检查App更新
         */
		 async  checkAppUpdate() {
			try {
				const currentVersion = uni.getSystemInfoSync().appVersion;
				console.log("当前版本号:", currentVersion);

				// 使用统一的API请求方式
				const res = await checkVersion({
					platform: uni.getSystemInfoSync().platform,
					currentVersion: currentVersion
				});

				// 比较版本号（假设返回数据中包含version字段）
				if (this.compareVersions(currentVersion, res.data.version)) {
					console.log("当前版本已是最新");
					return;
				}

				// 显示更新弹窗
				this.showUpdateDialog(res.data);

			} catch (err) {
				console.error("版本检查失败:", err);
			}
		},

        /**
         * 版本号比较（v1 < v2时返回true）
         */
        compareVersions(v1, v2) {
            const v1Parts = v1.split('.').map(Number);
            const v2Parts = v2.split('.').map(Number);
            for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
                const part1 = v1Parts[i] || 0;
                const part2 = v2Parts[i] || 0;
                if (part1 < part2) return false;
                if (part1 > part2) return true;
            }
            return true; // 相等
        },

        /**
         * 显示更新弹窗
         */
        showUpdateDialog(data) {
            let content = `发现新版本 ${data.version}\n更新内容：${data.description}`;
            
            uni.showModal({
                title: '版本更新',
                content: content,
                confirmText: '立即更新',
                showCancel: !data.force, // 强制更新时不显示取消按钮
                success: (res) => {
                    if (res.confirm) {
                        this.handleUpdate(data);
                    } else if (data.isForce) {
                        this.showUpdateDialog(data); // 强制更新时循环弹窗
                    }
                }
            });
        },

        /**
         * 执行更新操作
         */
        handleUpdate(data) {
            const platform = uni.getSystemInfoSync().platform;

            // Android：下载APK并安装
			if (platform === 'android') {
					uni.showLoading({ title: '下载中...', mask: true });
					uni.downloadFile({
						url: data.androidUrl,
						success: (downloadRes) => {
							uni.hideLoading();
							if (downloadRes.statusCode === 200) {
									uni.showModal({
										title: '安装提示',
										content: '请手动安装下载的APK文件',
										showCancel: false,
										success: () => {
											// 在 Android 上，可以通过浏览器下载后手动安装
											window.open(data.androidUrl);
										}
									});
								}
						},
						fail: (err) => {
							uni.hideLoading();
							uni.showToast({ title: '下载失败', icon: 'none' });
							console.error('下载失败:', err);
						}
					});
				}
				// H5/其他平台：引导手动下载
				else {
					window.open(data.androidUrl || data.iosUrl);
				}
			}
    },

    onLaunch: function() {
        // 网路监听（用户目前断网，切换wifi） 
        this.lib.NetWork.On(); 

        // 用户登录状态管理
        let userInfo = uni.getStorageSync('userInfo') || ''; 
        if (userInfo.id) { 
            uni.getStorage({ 
                key: 'userInfo', 
                success: (res) => { 
                    this.login(res.data); 
                } 
            }); 
        }

        // 启动版本检查
        console.log("=================开始验证APP版本更新==================");
        this.checkAppUpdate();
    },

    onShow: function() {
		uni.removeStorageSync('hasShownTaskPopup'); // 调试阶段可保留
        console.log('App Show');
    },

    onHide: function() {
        // console.log('App Hide');
    }
};
</script>


<style lang='scss'>
   	/*每个页面公共css */
   /* uni.css - 通用组件、模板样式库，可以当作一套ui库应用 */
   @import "@/uni_modules/uview-ui/index.scss";
   @import './common/uni.css';
   /* 图标 */
   @import './common/iconfont.css';
   	/* 引入动画库 */
   @import './common/animate.css';
   /* 公共样式 */
    @import './common/common.css';
	@font-face {
		font-family: yticon;
		font-weight: normal;
		font-style: normal;
		src: url('static/yzy.ttf') format('truetype');

	}

	.yticon {
		font-family: "yticon" !important;
		font-size: 16px;
		font-style: normal;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}

	.icon-yiguoqi1:before {
		content: "\e700";
	}

	.icon-iconfontshanchu1:before {
		content: "\e619";
	}

	.icon-iconfontweixin:before {
		content: "\e611";
	}

	.icon-alipay:before {
		content: "\e636";
	}

	.icon-shang:before {
		content: "\e624";
	}

	.icon-shouye:before {
		content: "\e626";
	}

	.icon-shanchu4:before {
		content: "\e622";
	}

	.icon-xiaoxi:before {
		content: "\e618";
	}

	.icon-jiantour-copy:before {
		content: "\e600";
	}

	.icon-fenxiang2:before {
		content: "\e61e";
	}

	.icon-pingjia:before {
		content: "\e67b";
	}

	.icon-daifukuan:before {
		content: "\e68f";
	}

	.icon-pinglun-copy:before{
		content: "\e612";
	}

	.icon-dianhua-copy:before {
		content: "\e621";
	}

	.icon-shoucang:before {
		content: "\e645";
	}

	.icon-xuanzhong2:before {
		content: "\e62f";
	}

	.icon-gouwuche_:before {
		content: "\e630";
	}

	.icon-icon-test:before {
		content: "\e60c";
	}

	.icon-icon-test1:before {
		content: "\e632";
	}

	.icon-bianji:before {
		content: "\e646";
	}

	.icon-jiazailoading-A:before {
		content: "\e8fc";
	}

	.icon-zuoshang:before {
		content: "\e613";
	}

	.icon-jia2:before {
		content: "\e60a";
	}

	.icon-huifu:before {
		content: "\e68b";
	}

	.icon-sousuo:before {
		content: "\e7ce";
	}

	.icon-arrow-fine-up:before {
		content: "\e601";
	}

	.icon-hot:before {
		content: "\e60e";
	}

	.icon-lishijilu:before {
		content: "\e6b9";
	}

	.icon-zhengxinchaxun-zhifubaoceping-:before {
		content: "\e616";
	}

	.icon-naozhong:before {
		content: "\e64a";
	}

	.icon-xiatubiao--copy:before {
		content: "\e608";
	}

	.icon-shoucang_xuanzhongzhuangtai:before {
		content: "\e6a9";
	}

	.icon-jia1:before {
		content: "\e61c";
	}

	.icon-bangzhu1:before {
		content: "\e63d";
	}

	.icon-arrow-left-bottom:before {
		content: "\e602";
	}

	.icon-arrow-right-bottom:before {
		content: "\e603";
	}

	.icon-arrow-left-top:before {
		content: "\e604";
	}

	.icon-icon--:before {
		content: "\e744";
	}

	.icon-zuojiantou-up:before {
		content: "\e605";
	}

	.icon-xia:before {
		content: "\e62d";
	}

	.icon--jianhao:before {
		content: "\e60b";
	}

	.icon-weixinzhifu:before {
		content: "\e61a";
	}

	.icon-comment:before {
		content: "\e64f";
	}

	.icon-weixin:before {
		content: "\e61f";
	}

	.icon-fenlei1:before {
		content: "\e620";
	}

	.icon-erjiye-yucunkuan:before {
		content: "\e623";
	}

	.icon-Group-:before {
		content: "\e688";
	}

	.icon-you:before {
		content: "\e606";
	}

	.icon-forward:before {
		content: "\e607";
	}

	.icon-tuijian:before {
		content: "\e610";
	}

	.icon-bangzhu:before {
		content: "\e679";
	}

	.icon-share:before {
		content: "\e656";
	}

	.icon-yiguoqi:before {
		content: "\e997";
	}

	.icon-shezhi1:before {
		content: "\e61d";
	}

	.icon-fork:before {
		content: "\e61b";
	}

	.icon-kafei:before {
		content: "\e66a";
	}

	.icon-iLinkapp-:before {
		content: "\e654";
	}

	.icon-saomiao:before {
		content: "\e60d";
	}

	.icon-shezhi:before {
		content: "\e60f";
	}

	.icon-shouhoutuikuan:before {
		content: "\e631";
	}

	.icon-gouwuche:before {
		content: "\e609";
	}

	.icon-dizhi:before {
		content: "\e614";
	}

	.icon-fenlei:before {
		content: "\e706";
	}

	.icon-xingxing:before {
		content: "\e70b";
	}

	.icon-tuandui:before {
		content: "\e633";
	}

	.icon-zuanshi:before {
		content: "\e615";
	}

	.icon-zuo:before {
		content: "\e63c";
	}

	.icon-shoucang2:before {
		content: "\e62e";
	}

	.icon-shouhuodizhi:before {
		content: "\e712";
	}

	.icon-yishouhuo:before {
		content: "\e71a";
	}

	.icon-dianzan-ash:before {
		content: "\e617";
	}
.icon-youxiang:before {
  content: "\e908";
}





	view,
	scroll-view,
	swiper,
	swiper-item,
	cover-view,
	cover-image,
	icon,
	text,
	rich-text,
	progress,
	button,
	checkbox,
	form,
	input,
	label,
	radio,
	slider,
	switch,
	textarea,
	navigator,
	audio,
	camera,
	image,
	video {
		box-sizing: border-box;
	}
	/* 骨架屏替代方案 */
	.Skeleton {
		background: #f3f3f3;
		padding: 20upx 0;
		border-radius: 8upx;
	}

	/* 图片载入替代方案 */
	.image-wrapper {
		font-size: 0;
		background: #f3f3f3;
		border-radius: 4px;

		image {
			width: 100%;
			height: 100%;
			transition: .6s;

			&.loaded {
				
			}
		}
	}
	.clamp {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		display: block;
	}
	.titlemp{
		height: 104upx!important;
		overflow:hidden!important;
		text-overflow:ellipsis!important;
		display:-webkit-box!important;
		-webkit-box-orient:vertical!important;
		-webkit-line-clamp:2!important;
	}
	.common-hover {
		background: #f5f5f5;
	}

	/*边框*/
	.b-b:after,
	.b-t:after {
		position: absolute;
		z-index: 3;
		left: 0;
		right: 0;
		height: 0;
		content: '';
		transform: scaleY(.5);
		border-bottom: 1px solid $border-color-base;
	}

	.b-b:after {
		bottom: 0;
	}

	.b-t:after {
		top: 0;
	}

	/* button样式改写 */
	uni-button,
	button {
		height: 80upx;
		line-height: 80upx;
		font-size: $font-lg + 2upx;
		font-weight: normal;

		&.no-border:before,
		&.no-border:after {
			border: 0;
		}
	}

	uni-button[type=default],
	button[type=default] {
		color: $font-color-dark;
	}

	/* input 样式 */
	.input-placeholder {
		color: #999999;
	}

	.placeholder {
		color: #999999;
	}
	.uni-tabbar__label{
font-size: 24upx;
font-family: Regular;
font-weight: 400;
color: #8C8C8C !important;
}
 .uni-tabbar__icon { // tabBar 图标
                    width: 19px!important;
                    height: 20px!important;
                }
</style>
