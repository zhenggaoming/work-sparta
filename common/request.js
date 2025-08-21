import Vue from 'vue'
import axios from 'axios'
// let baseURL = 'http://192.168.3.34:13020/'
// let baseURL = 'http://47.251.33.152:13020/'
// const baseUrl = process.env.NODE_ENV === 'development' ? "/api/" : "/api/";
// console.log(process.env.NODE_ENV)
// console.log(baseUrl)
var BASE_URL = 'http://uxpres-biz-app.xxtd1.com';
// #ifdef H5
BASE_URL = 'http://uxpres-biz-app.xxtd1.com';
// #endif

const service = axios.create({
    withCredentials: true,
    crossDomain: true,
    timeout: 10000,
    baseURL: BASE_URL,
    header: {
        'Content-Type': 'application/json; charset=utf-8'
    }
})

// request拦截器,在请求之前做一些处理
service.interceptors.request.use(
    config => {
        // if (store.state.token) {
        //     // 给请求头添加user-token


        let token_user
        token_user = uni.getStorageSync('token', );
        config.headers["token"] = token_user

        // }
        // console.log('请求拦截成功')
        return config;
    },
    error => {
        console.log(error); // for debug
        return Promise.reject(error);
    }
);

//配置成功后的拦截器
service.interceptors.response.use(res => {
    if (res.data.code == 401) {
        uni.showToast({
            title: 'Login failed, please login again',
            icon: 'none'
        })
        setTimeout(function() {
            uni.navigateTo({
                url: '/pages/public/login'
            })
        }, 2000)

    } else if (res.data.code !== 200) {
        uni.showToast({ title: res.data.message, icon: "none" });
        return Promise.reject(new Error(res.data.message || 'Error'))

    } else {
        return res
    }
}, error => {
    uni.showToast({ title: 'request timeout', icon: "none" });
    return Promise.reject(error)
})


axios.defaults.adapter = function(config) { //自己定义个适配器，用来适配uniapp的语法
    return new Promise((resolve, reject) => {
        console.log(config)
        var settle = require('axios/lib/core/settle');
        var buildURL = require('axios/lib/helpers/buildURL');
        uni.request({
            method: config.method.toUpperCase(),
            url: config.baseURL + buildURL(config.url, config.params, config.paramsSerializer),
            header: config.headers,
            data: config.data,
            dataType: config.dataType,
            responseType: config.responseType,
            sslVerify: config.sslVerify,
            complete: function complete(response) {
                console.log("Execution completed:", response)
                response = {
                    data: response.data,
                    status: response.statusCode,
                    errMsg: response.errMsg,
                    header: response.header,
                    config: config
                };

                settle(resolve, reject, response);
            }
        })
    })
}
export default service