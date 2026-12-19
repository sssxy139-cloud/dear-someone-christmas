# Dear Someone · Christmas Post 🎄

> A little Christmas wish, sealed just for you.

一个圣诞主题的互动贺卡网站。走进北极邮局，通过复古抓信机抽取神秘圣诞信件，收集邮票，也可以亲手写下祝福、制作专属火漆印章，并把信件保存在自己的信箱里。

**[在线体验 · Live Demo](https://dear-someone-christmas.pages.dev/)**

网站支持电脑、平板及手机横屏和竖屏浏览。

## 主要功能

- **抓信机**（Pick）：投入免费金币，移动摇杆，抓取随机信件，体验完整的抓取和投递动画。
- **拆信**（Open）：打开火漆封缄的信封，阅读随机圣诞祝福，还可能获得稀有金色信件。
- **写信**（Write a letter）：编辑信件内容，预览信纸，选择邮票、贴纸，以及火漆颜色和字母印章。
- **个人信箱**（Your letters）：保存、查看和重新编辑自己写过的信件。
- **邮票收藏**（Stamps）：通过抓信解锁邮票与奖励贴纸。收藏册包含五种邮票。
- **声音与动画**：提供可关闭的音效、3D 机械爪、飘雪和节日动效，并支持系统的减少动态效果设置。

## 操作说明

1. 点击金币，或将金币拖入机器上的投币口。
2. 点击或拖动摇杆调整机械爪位置。电脑端也可以使用左右方向键。
3. 点击机器上的抓取按钮或 **Grab a letter** 开始抓信。若首次抓取失败，可以免费重试。
4. 抓取成功后，点击信封或 **Open letter** 拆信。
5. 点击 **Write a letter** 即可创作新信件，完成后选择 **Seal & save**，再按下火漆印章保存。
6. 在 **Your letters** 查看已保存信件，在 **Stamps** 查看邮票收藏。

## 技术栈

| 技术 | 用途 |
| --- | --- |
| HTML5 | 页面结构、表单和原生弹窗 |
| CSS3 | 圣诞主题样式、动画及响应式布局 |
| 原生 JavaScript | 游戏逻辑、写信、收藏和状态管理 |
| Three.js / WebGL | 3D 机械爪渲染，支持 SVG 回退 |
| Web Audio API | 游戏及交互音效 |
| Canvas / SVG | 粒子动画与界面装饰 |
| localStorage | 浏览器本地保存信件、收藏和声音设置 |
| Cloudflare Pages | 静态网站托管与 GitHub 自动部署 |

项目采用纯前端静态架构，无需 Node.js 构建、数据库或后端服务。

## 项目结构

```text
.
├── README.md
└── site/
    ├── index.html       # 网站入口及页面结构
    ├── style.css        # 基础样式、机器界面及动画
    ├── holiday.css      # 圣诞主题与响应式布局
    ├── app.js           # 抓信、拆信、编辑及保存流程
    ├── arcade.js        # 投币、摇杆、抓取及场景动效
    ├── extras.js        # 邮票收藏、贴纸与火漆印章
    ├── motor.js         # 3D 机械爪渲染
    ├── three.js         # Three.js 本地库
    ├── art.png          # 信封、信纸和邮票素材
    ├── stage.png        # 抓信机素材
    ├── wax.png          # 火漆印章素材
    ├── pen.ttf          # 手写字体
    ├── serif.ttf        # 标题字体
    └── *-license.txt    # 第三方字体和库许可
```

## 本地运行

克隆仓库并进入项目目录：

```bash
git clone https://github.com/sssxy139-cloud/dear-someone-christmas.git
cd dear-someone-christmas
```

使用 Python 3 启动本地静态服务器：

```bash
python3 -m http.server 8000 --directory site
```

在浏览器打开 [http://localhost:8000](http://localhost:8000)。无需安装 npm 依赖。

## 部署与更新

网站已连接 Cloudflare Pages，通过 GitHub 的 `main` 分支进行自动部署。

| Cloudflare Pages 配置项 | 配置值 |
| --- | --- |
| 生产分支 | `main` |
| 框架预设 | None |
| 根目录 | 仓库根目录 |
| 构建命令 | `exit 0` |
| 构建输出目录 | `site` |
| 生产自动部署 | 已启用 |

修改 `site/` 下的文件后，提交并推送到 `main` 分支即可更新网站：

```bash
git add site/
git commit -m "Update Christmas Post"
git push origin main
```

部署成功后，原有网站地址继续有效。也可以在 Cloudflare 的 Workers & Pages 控制台查看部署日志和历史版本。

## 信件与数据

信件、邮票、贴纸奖励和声音设置保存在当前浏览器的本地存储中。网站无需注册账号，也没有在线信件发送或跨设备同步功能。更换浏览器、设备或网站域名，以及清除站点数据后，原有本地记录可能无法继续访问。

## 第三方许可

项目包含 Three.js、Instrument Serif 和 Kalam 字体，相关许可文本位于 `site/`：

- [Three.js 许可](site/three-license.txt)
- [Instrument Serif 许可](site/instrumentserif-license.txt)
- [Kalam 许可](site/kalam-license.txt)

---

✦ Merry Christmas, from the North Pole Post Office.
