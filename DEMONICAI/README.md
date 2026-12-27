# DEMONIC AI — Official Website

线上地址：<https://yistarline.icu/DEMONICAI/>  
所在仓库：<https://github.com/STDEgood/YiStarLine_Official>  
托管方式：GitHub Pages（`main` 分支根目录，`.nojekyll`，legacy Pages）

这是《Demonic AI》的官方静态站点。没有构建步骤：直接修改 HTML / CSS / JS 后提交即可，GitHub Pages 会自动发布。

## 目录

```text
DEMONICAI/
  index.html              单页官网
  site.css                全部样式与响应式规则
  site.js                 移动端菜单、桌面交互示意、PV 章节跳转、截图画廊
  assets/
    icon*.png             游戏图标
    favicon.ico
    apple-touch-icon.png
    grain.png             暗色表面的细微颗粒
    og-image.jpg          社交预览图（1200×675）
    hero-chat.png         首屏所用实机聊天界面
    screenshots/          UI 截图（聊天、卡牌、解密、账号、设置、语言、删除菜单）
    execution/            两张处决过场静帧
    pv/                   官方 PV、海报、原声与 NO WAY OUT 静帧
    downloads/            媒体资料包 ZIP
  README.md
```

## 页面结构

1. Hero：游戏图标、标题、tagline、官方 PV 入口与 5 / 3 / 1 / 117 数据
2. Ticker：FIVE SHORTCUTS / THREE WAGERS / ONE FATE / NO WAY OUT
3. Official PV / MV「FIVE」：成片、原声、海报、章节跳转
4. 玩法：桌面棋盘、5 个快捷方式、3 份赌约、1 份命数、117 槽位；含可点击的桌面演示
5. 卡牌：v1.2.0 四张新卡 + 可展开的 16 张完整牌库
6. 终局：两张真实处决过场静帧
7. 画面：九张实机界面截图，点击打开截图查看器
8. 设计原则：本地账号、真实桌面文件、无全屏/键盘钩子、聊天存档、三语言、GLM + 本地回退
9. 更新：v1.2.0、官方 PV、站点上线
10. 版本与媒体资料：Windows v1.2.0 状态与 Press Kit 下载

## 维护

- 新增/替换站内文件时，请保持**路径大小写一致**（GitHub Pages 区分大小写）。
- 截图、PV、海报均来自 Demonic AI v1.2.0 与 `promo/` 生成物；替换时同步更新 `assets/` 与媒体资料包。
- 站内 `<video>` 使用约 6.7 MB、1920×1080 的网页优化版 `assets/pv/demonic-ai-pv-five-web-1080p.mp4`；完整版 51 MB PV 存放在 GitHub Release `pv-five`，页面下载按钮指向该 Release 资产。替换 PV 时同步更新这两处。
- 媒体资料包 `assets/downloads/DemonicAI_PressKit_v1.2.0.zip` 是手动生成的快照；媒体素材变化时重新打包。
- 游戏下载与公开发布信息尚未挂到该页面，避免公开包含本地 GLM API Key 的构建。准备好公开包/下载地址后，在「版本」段落补上 CTA 即可。
- Bilibili 视频发布后，可在 `<nav>` 或 PV 信息区增加一条外链；目前页面直接内嵌 1080p MP4。
- 不要在网页目录内放入 `config/glm.json`、存档、API Key 或任何个人数据。

## 本地预览

在 `YiStarLine_Official` 仓库根目录启动静态服务器：

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

访问 <http://127.0.0.1:8765/DEMONICAI/>。

## 内容口径

- v1.2.0 是当前 Windows 版本；页面不虚构公开发布时间或下载链接。
- PV「FIVE」为 56 秒，1920×1080、30 fps；音频经过响度检查，旁白声部高于音乐。
- 站点不接入第三方统计脚本、外部字体或远程资源。

© 2026 YiStarLine Studio。Demonic AI 为本项目原创作品。
