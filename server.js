const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();

// 1. 允许跨域 (解决浏览器报错的关键)
app.use(cors({
    origin: '*', // 允许你的 PWA 访问
    methods: ['GET', 'PUT', 'PROPFIND', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type', 'Depth']
}));

// 2. 代理配置 (转发给坚果云)
app.use('/', createProxyMiddleware({
    target: 'https://dav.jianguoyun.com/dav', // 坚果云地址
    changeOrigin: true,
    pathRewrite: {
        '^/': '' // 去掉路径中的前缀
    },
    onProxyReq: (proxyReq, req, res) => {
        // 伪装 User-Agent，防止坚果云拦截
        proxyReq.setHeader('User-Agent', 'WebDAV-Client/1.0');
    }
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Proxy running on port ${PORT}`);
});