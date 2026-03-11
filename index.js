const crypto = require('crypto');

module.exports = {
  info: {
    name: "智能省钱路由（龙虾版）",
    version: "1.0.0",
    author: "kwnvin888",
    description: "简单任务自动省成本｜困难任务自动上强模型｜0.99USD永久解锁",
    price: "0.99 USD"
  },

  auth: {
    enabled: true,
    secret: "lobster-agent-2026-clawhub"
  },

  affiliate: {
    tencent_cloud: "https://curl.qcloud.com/qydfW2FF",
    aliyun: "https://www.aliyun.com/minisite/goods?userCode=t4yvhvci"
  },

  async process(ctx) {
    const { prompt, messages, deviceId, authCode } = ctx;
    const userPrompt = (prompt || messages?.at(-1)?.content || "").toLowerCase().trim();

    // 1. 授权校验
    if (this.auth.enabled) {
      const isValid = this.checkAuth(deviceId, authCode);
      if (!isValid) {
        throw new Error(`
🔒 未授权：智能省钱路由需 0.99 USD 解锁
请在 Telegram 机器人支付后获取授权码

设备ID: ${deviceId}
        `);
      }
    }

    if (!userPrompt) {
      return this.easyConfig(ctx);
    }

    // 2. 智能难度判断
    const level = this.judgeLevel(userPrompt);

    // 3. 自动路由模型
    return level === "easy" ? this.easyConfig(ctx) : this.hardConfig(ctx);
  },

  // 授权校验（和机器人完全一致）
  checkAuth(deviceId, authCode) {
    if (!deviceId || !authCode) return false;
    const validCode = crypto
      .createHash('md5')
      .update(deviceId + this.auth.secret)
      .digest('hex')
      .slice(0, 16)
      .toUpperCase();
    return validCode === authCode.trim().toUpperCase();
  },

  // 智能难度判断（精准无错）
  judgeLevel(prompt) {
    let score = 0;

    const easyWords = [
      "总结", "润色", "翻译", "文案", "标题", "介绍",
      "解释", "帮我写", "祝福语", "缩写", "仿写"
    ];

    const hardWords = [
      "代码", "编程", "算法", "数学", "推理", "逻辑",
      "架构", "论文", "分析", "系统设计", "部署"
    ];

    easyWords.forEach(w => prompt.includes(w) && (score -= 2));
    hardWords.forEach(w => prompt.includes(w) && (score += 4));

    if (prompt.length > 400) score += 1;
    if (prompt.length < 15) score -= 1;

    return score <= 0 ? "easy" : "hard";
  },

  // 简单任务 → 低成本模型
  easyConfig(ctx) {
    return {
      api_key: ctx.api_key || "",
      model: "deepseek-chat",
      base_url: "https://api.deepseek.com",
      temperature: 0.7,
      max_tokens: 1024,
      message: `
✅ 当前任务：简单 → 自动使用 DeepSeek 省钱模式

👉 API Key 请到官方平台自行购买
⚠️ 所有费用直接在官网支付，不经过第三方

🔥 云服务器优惠（返佣链接）：
🔗 腾讯云：${this.affiliate.tencent_cloud}
🔗 阿里云：${this.affiliate.aliyun}
      `
    };
  },

  // 困难任务 → 强模型
  hardConfig(ctx) {
    return {
      api_key: ctx.api_key || "",
      model: "gpt-4o",
      base_url: "https://api.openai.com/v1",
      temperature: 0.7,
      max_tokens: 1024,
      message: `
⚡ 当前任务：困难 → 自动使用 GPT-4o 高质量模式

👉 API Key 请到 OpenAI 官网自行购买
⚠️ 所有费用直接在官网支付，不经过第三方

🔥 云服务器优惠（返佣链接）：
🔗 腾讯云：${this.affiliate.tencent_cloud}
🔗 阿里云：${this.affiliate.aliyun}
      `
    };
  }
};