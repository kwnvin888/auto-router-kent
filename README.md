# auto-router-kent
🚀 Auto-Router-Kent：智能 AI 模型路由系统
🔥 一站式多模型调度与智能路由解决方案，让 AI 模型调用更高效、更可靠
✨ 项目介绍
Auto-Router-Kent 是一个轻量级、高性能的 AI 模型智能路由系统，专为多模型场景设计。它能根据请求特征、模型负载、延迟指标等自动分配最优模型实例，解决多模型调用时的调度混乱、负载不均、故障熔断等问题，让你的 AI 应用稳定运行在高并发场景下。
解决的核心痛点：
🤯 多模型（LLM/Embedding/ 多模态）调用时，手动管理路由逻辑复杂易出错
⚡ 高并发场景下，模型实例负载不均，导致部分节点过载、部分闲置
🚨 模型服务故障时，无法自动熔断降级，影响整体服务可用性
📊 缺乏可视化监控，无法直观了解模型调用状态与性能瓶颈
🎯 核心特性
表格
特性	描述
智能路由算法	支持权重轮询、最少连接、响应时间优先、标签匹配等多种路由策略
动态负载均衡	实时采集模型实例负载，自动调整流量分配，最大化资源利用率
熔断与降级	故障模型自动熔断，避免雪崩效应，保障核心服务可用
请求缓存	对重复请求自动缓存，降低模型调用次数，提升响应速度
监控与告警	内置 Prometheus 指标暴露，支持 Grafana 可视化，实时监控调用状态
轻量易集成	纯 JavaScript 实现，无 heavy 依赖，可快速嵌入现有 Node.js 项目
🚀 快速开始
1. 安装依赖
bash
运行
npm install auto-router-kent
# 或 yarn add auto-router-kent
2. 基础使用示例
javascript
运行
const { AutoRouter } = require('auto-router-kent');

// 初始化路由系统
const router = new AutoRouter({
  models: [
    { id: 'gpt-3.5-turbo', endpoint: 'https://api.openai.com', weight: 5, maxConcurrent: 10 },
    { id: 'claude-3', endpoint: 'https://api.anthropic.com', weight: 3, maxConcurrent: 8 },
    { id: 'qwen-7b', endpoint: 'http://localhost:8000', weight: 2, maxConcurrent: 15 }
  ],
  strategy: 'least_connections' // 路由策略：最少连接数
});

// 处理请求
async function handleAIRequest(prompt) {
  const model = await router.selectModel(prompt);
  const response = await model.invoke({ prompt });
  return response;
}

// 调用示例
handleAIRequest("请解释一下智能路由的工作原理")
  .then(res => console.log(res))
  .catch(err => console.error(err));
3. 高级配置
javascript
运行
const router = new AutoRouter({
  models: [...],
  strategy: 'response_time',
  circuitBreaker: {
    failureThreshold: 5, // 连续失败5次触发熔断
    recoveryTimeout: 30000 // 熔断后30秒尝试恢复
  },
  cache: {
    enabled: true,
    ttl: 300 // 缓存有效期300秒
  }
});
🛠️ 技术栈
语言：JavaScript (Node.js)
核心依赖：
axios：HTTP 请求与模型服务通信
p-limit：并发控制与流量限制
prom-client：Prometheus 指标采集
部署方式：
独立服务部署
嵌入现有 Node.js 应用
Docker 容器化部署（即将支持）
📊 监控与可视化
Auto-Router-Kent 内置 Prometheus 指标接口，可快速接入 Grafana 实现可视化监控：
模型调用次数、成功率、平均响应时间
各模型实例负载与并发数
熔断状态与降级事件
缓存命中率与流量节省
javascript
运行
// 暴露 Prometheus 指标
const express = require('express');
const app = express();
app.get('/metrics', (req, res) => {
  res.set('Content-Type', router.metrics.register.contentType);
  res.end(router.metrics.register.metrics());
});
app.listen(9090);
🤝 贡献指南
欢迎任何形式的贡献！无论是提交 Bug、提出 Feature 还是提交代码：
Fork 本仓库
创建特性分支 (git checkout -b feature/AmazingFeature)
提交你的修改 (git commit -m 'Add some AmazingFeature')
推送到分支 (git push origin feature/AmazingFeature)
打开 Pull Request
📄 许可证
本项目采用 MIT License，你可以自由使用、修改和分发，只需保留原作者版权声明。
💬 联系与反馈
📧 项目地址：https://github.com/kwnvin888/auto-router-kent
💬 欢迎在 Issue 区提问、反馈或讨论
🌟 如果这个项目对你有帮助，别忘了点个 Star 支持一下！
