# Uneven AI Benchmark

[English](README.md) | **中文**

AI（以 Transformer 为核心技术）的能力是参差不齐的——它们在不同任务上的表现存在差异。**Uneven AI Benchmark** 致力于记录这些 AI 在不同任务测试中的表现，以及它们随模型版本迭代的变化趋势。

> 这是一个面向终端用户的网站项目，计划通过 **GitHub Pages** 发布。

---

## 测试方法

0. 选定一个 AI 智能体软件和 AI 模型，录制测试全过程作为具备一定可靠性的证据。
1. 给 AI 一个清晰明确的任务目标，让其持续工作，直到 AI 认为已达成目标。
2. AI 停止工作后，记录 Token 使用量；由人类验证目标达成的程度并记录。
3. 若未完全达成目标，将未达成的方面告知 AI，让其继续工作，直到 AI 认为已达成目标。
4. 回到第 2 步。
5. 若仍无法达成目标，注明情况并结束测试。

---

## 声明

- 这是一个不那么专业且成熟的项目。
- 部分数据依赖人类主观判断，虽具备一定的可靠性，但并非绝对，请理性参考。
- 网站由 AI 开发；记录与验证工作完全由人类完成。

---

## 项目状态

🚧 早期阶段：主页、测试记录页、深色模式和本地录入工具已经就绪，测试数据正在开始收集。

## 本地开发

在仓库根目录启动静态服务器，这样网站和录入工具都能访问：

```bash
python3 -m http.server 8000
```

- 网站：<http://localhost:8000/public/>
- 录入工具：<http://localhost:8000/admin/>

## 录入工具（仅本地使用）

`admin/` 是一个用来新增和更新测试记录的本地页面，只在你自己电脑上运行，**不会**部署到 GitHub Pages。

1. 按上面的方式启动本地服务器。
2. 用 Chrome 或 Edge 打开 <http://localhost:8000/admin/>（需要支持 File System Access API）。
3. 点击 **选择 public/data 文件夹**，选中仓库里的 `public/data` 文件夹，并在浏览器弹窗里允许读写。
4. 新建或编辑测试，添加模型测试（模型 + 智能体软件）和轮次，然后点 **保存**。
5. 在终端里 commit 并 push，GitHub Actions 会自动部署更新后的 `public/`。

保存时会写入 `public/data/tests/<test-id>.json`，并更新 `public/data/index.json`。

## 项目结构

```text
public/              公开的终端用户网站（部署到 GitHub Pages）
  data/              测试记录与 index.json，由录入工具写入
admin/               仅本地使用的录入工具（不部署）
.github/workflows/   GitHub Actions 自动部署配置
```

## 许可证

[MIT](LICENSE) © flash
