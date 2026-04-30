# scientific-method-mentor

一个基于 Next.js 的“科学研究方法导师智能体”Web 应用。支持对话引导、研究工作台自动更新、阶段进度跟踪、Markdown 导出、localStorage 会话持久化。

## 运行方式

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

```bash
cp .env.example .env.local
```

可选配置：
- `OPENAI_API_KEY`: OpenAI-compatible API key
- `OPENAI_BASE_URL`: 默认 `https://api.openai.com/v1`
- `OPENAI_MODEL`: 默认 `gpt-4o-mini`
- `NEXT_PUBLIC_MOCK_MODE=true`: 强制使用 mockAgent

3. 启动开发服务器

```bash
npm run dev
```

打开 `http://localhost:3000`。

## Mock 模式

满足任一条件自动启用 mock：
- `NEXT_PUBLIC_MOCK_MODE=true`
- 未设置 `OPENAI_API_KEY`

## 功能清单

- 科研导师式引导对话（每轮包含方法提示和引导问题）
- 阶段状态流转（从现象到草案）
- 研究工作台结构化更新
- 清空会话
- 导出 Markdown 草案
- localStorage 自动恢复
- API 输入输出 Zod 校验
