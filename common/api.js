import request from './request.js'


export function checkVersion(data) {
    return request({
        url: '/h5/app/checkVersion',
        method: 'post',
        data,
    }).then(res => {
        console.log("原始响应:", res);  // 检查 res 结构
        return res.data;  // 确保返回的是解析后的 data
    });
}

export function toLogin(data) {
    return request({
        url: '/h5/auth/login',
        method: 'post',
        data,
    })
}


//获取注册验证码
export function regCode(data) {
    return request({
        url: '/h5/auth/sendRegisterCode',
        method: 'post',
        data,
    })
}


// 注册
export function addUser(data) {
    return request({
        url: '/h5/user/addUser',
        method: 'post',
        data,		
    })
}




// 激活
export function activateUser(data) {
    return request({
        url: '/h5/user/activateUser',
        method: 'post',
        data,
		
    })
}


//首页任务列表
export function h5GoodsPage(data) {
    return request({
        url: '/h5/goods/h5GoodsPage',
        method: 'post',
        data,
    })
}


//任务详情
export function queryPlaceOrderParam(id, data) {
    return request({
        url: `/h5/order/queryPlaceOrderParam/${id}`,
        method: 'get',
        params: data,
		
    })
}


//修改密码  验证码
export function sendUpdatePwdCode(data) {
    return request({
        url: `/h5/auth/sendUpdatePwdCode`,
        method: 'post',
        data,
		
    })
}

//邮箱修改密码


export function updatePwdCode(data) {
    return request({
        url: `/h5/auth/updatePwdCode`,
        method: 'post',
        data,
		
    })
}

// 收款账户列表
export function userBank_userBank(data) {
    return request({
        url: `/h5/userBank/userBankPage`,
        method: 'post',
        data,
		
    })
}

//新增账户

export function userBank_addUserBank(data) {
    return request({
        url: `/h5/userBank/addUserBank`,
        method: 'post',
        data,
		
    })
}

//确认下单
export function order_confirmOrder(data) {
    return request({
        url: `/h5/order/confirmOrder`,
        method: 'post',
        data,
		
    })
}


//订单列表
export function order_userOrderPage(data) {
    return request({
        url: `/h5/order/userOrderPage`,
        method: 'post',
        data,
		
    })
}

//我的订单详情
export function order_userOrderDetail(id) {
    return request({
        url: `/h5/order/userOrderDetail/${id}`,
		method: 'get'
    })
}



//确认收款
export function order_confirmCollection(data) {
    return request({
        url: `/h5/order/confirmCollection`,
        method: 'post',
        data,
		
    })
}

//是否显示红点
export function order_getH5IndexCount(data) {
    return request({
        url: `/h5/order/getH5IndexCount`,
        method: 'get',
        params: data,
		
    })
}

//变更用户收款账户

export function order_userChangeReceiveBank(data) {
    return request({
        url: `/h5/order/userChangeReceiveBank`,
        method: 'post',
        data,
		
    })
}

// 用户取消订单
//
export function order_cancelOrder(data) {
    return request({
        url: `/h5/order/cancelOrder`,
        method: 'post',
        data,
    })
}


// 延期确认
export function order_orderDelay(data) {
    return request({
        url: `/h5/order/orderDelay`,
        method: 'post',
        data,
		
    })
}

//打款->上传支付凭证
export function order_uploadPayProof(data) {
    return request({
        url: `/h5/order/uploadPayProof`,
        method: 'post',
        data,
		
    })
}


//上传图片
export function common_uploadFile(data) {
    return request({
        url: `/h5/common/uploadFile`,
        method: 'post',
        data,
        headers: {
            'Content-Type': 'multipart/form-data'
        },
		
    })
}

//获取用户详情


export function user_getUserDetail(data) {
    return request({
        url: `/h5/user/getUserDetail`,
        method: 'get',
        params: data,
		
    })
}


//充值记录

export function userAccount_userAccountHistoryPage(data) {
    return request({
        url: `/h5/userAccount/userAccountHistoryPage`,
        method: 'post',
        data,
		
    })
}


//用户提现


export function userAccount_userDrawCash(data) {
    return request({
        url: `/h5/userAccount/userDrawCash`,
        method: 'post',
        data,
		
    })
}


//提现记录


export function userAccount_settRecordPage(data) {
    return request({
        url: `/h5/userAccount/settRecordPage`,
        method: 'post',
        data,
		
    })
}

//删除收款账户

export function userBank_updateUserBankStatus(id, status, data) {
    return request({
        url: `/h5/userBank/updateUserBankStatus/${id}/${status}`,
        method: 'get',
        params: data,
		
    })
}


//支付密码修改获取验证码

export function auth_sendUpdatePayPwdCode(data) {
    return request({
        url: `/h5/auth/sendUpdatePayPwdCode`,
        method: 'get',
        params: data,
		
    })
}

//修改支付密码

export function auth_updatePayPwdCode(data) {
    return request({
        url: `/h5/auth/updatePayPwdCode`,
        method: 'post',
        data,
		
    })
}

//系统内修改密码


export function user_updatePwd(data) {
    return request({
        url: `/h5/user/updatePwd`,
        method: 'post',
        data,
		
    })
}

// 查询账户与流水

export function userAccount_getUserAccAndHistory(data) {
    return request({
        url: `/h5/userAccount/getUserAccAndHistory`,
        method: 'post',
        data,
		
    })
}

//托管费率 


export function trust_getAddTrustParam(id, data) {
    return request({
        url: `/h5/trust/getAddTrustParam/${id}`,
        method: 'get',
        params: data,
		
    })
}

//添加托管记录

export function trust_addTrust(data) {
    return request({
        url: `/h5/trust/addTrust`,
        method: 'post',
        data,
		
    })
}

//托管列表

export function trust_userTrustRecordPage(data) {
    return request({
        url: `/h5/trust/userTrustRecordPage`,
        method: 'post',
        data,
		
    })
}


//托管订单详情

export function trust_userTrustRecordDetail(id, data) {
    return request({
        url: `/h5/trust/userTrustRecordDetail/${id}`,
        method: 'get',
        params: data,
		
    })
}

//取消托管
export function trust_cancelTrustRecord(id, data) {
    return request({
        url: `/h5/trust/cancelTrustRecord/${id}`,
        method: 'get',
        params: data,
		
    })
}


// 获取手续费

export function h5userAccountgetUserDrawParam(data) {
    return request({
        url: `/h5/userAccount/getUserDrawParam`,
        method: 'get',
        params: data,
		
    })
}

//获取用户短信

 
 export function userMsgaddUserMsgRecord(data) {
     return request({
         url: `/h5/userMsg/addUserMsgRecord`,
         method: 'post',
      data,
	  
     })
 }
 
 //获取短信 是否存在

 export function userMsggetUserLastMsgTime(data) {
     return request({
         url: `/h5/userMsg/getUserLastMsgTime`,
         method: 'get',
    params: data,
	
     })
 }
 

 //查询充值兑换比例
 export function getExchangeRate() {
   return request({
     url: '/h5/order/getUserRatio',
     method: 'GET',
   })
 };
 
 
 // 获取新手任务状态
 export const getNewbieTasks = () => {
     return new Promise((resolve) => {
         setTimeout(() => {
             resolve({
                 data: {
                     code: 200,
                     data: [
                         { id: 1, status: 0 }, // 0-未完成 1-已完成
                         { id: 2, status: 1 },
                         { id: 3, status: 0 },
                         { id: 4, status: 0 }
                     ]
                 }
             });
         }, 500);
     });
 };
 
 // 完成任务
 export const completeNewbieTask = (taskId) => {
     return new Promise((resolve) => {
         setTimeout(() => {
             resolve({
                 data: {
                     code: 200,
                     message: '任务完成状态更新成功'
                 }
             });
         }, 500);
     });
 };