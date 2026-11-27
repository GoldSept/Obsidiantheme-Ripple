# Ripple

[English](README.md)

Ripple 是适用于 Obsidian 的明暗双模式主题。笔记窗格使用离线渐变背景，阅读视图提供水纹玻璃代码块、彩色引用和分级标题。文件列表沿用月相文件夹和星标文件样式。

## 安装

### 从社区主题市场安装

打开「设置 → 外观 → 主题 → 管理」，搜索 **Ripple**，点击「使用」。

### 手动安装

1. 从仓库根目录下载 [manifest.json](manifest.json) 和 [theme.css](theme.css)。
2. 将两个文件放入知识库的 `.obsidian/themes/Ripple/`。
3. 打开「设置 → 外观」，在「主题」下拉菜单中选择 Ripple。若列表尚未刷新，重新打开 Obsidian。

主题跟随 Obsidian 的基础配色，强调色可在「外观」中调整。从旧版 Notes 片段迁移时，可关闭对应片段，避免重复加载样式和设置。

## 自定义水纹玻璃

Ripple 为渲染后的代码块和弹出菜单提供默认的水纹玻璃效果。安装以下插件后，一组参数即可调节所有已接入的组件。

1. 在「设置 → 第三方插件 → 浏览」中搜索、安装并启用 **Style Settings**。它提供磨砂、染色和内外阴影等可视化设置。
2. 若需实时调整**噪声频率**和**扭曲强度**，下载 **Code Glass Controls** 的两个文件，放入知识库的 `.obsidian/plugins/code-glass-controls/`。 [manifest.json](plugins/code-glass-controls/manifest.json) · [main.js](plugins/code-glass-controls/main.js)
3. 在「设置 → 第三方插件」刷新已安装插件列表并启用 **Code Glass Controls**。
4. 打开「设置 → Style Settings → 水纹玻璃」，开启「启用高级参数」。Code Glass Controls 会把两个滑块的值应用到共享的 SVG 滤镜。

实时预览中正在编辑的代码块沿用 Obsidian 的代码行布局。

## 笔记中的自定义样式

在笔记中插入下表的 HTML，即可使用 Ripple 内置样式。高亮和键帽可以写在句子中，文件名标签单独成行，与后面的代码块留一空行。标签内填写纯文本，反引号代码和双链放在标签外。

| 模板文件       | 用途                 | 可复制片段                                  |
| -------------- | -------------------- | ------------------------------------------- |
| `General.md` | 通用标记             | `<mark class="general">占位符</mark>`     |
| `Tip.md`     | 实用提示             | `<mark class="tip">占位符</mark>`         |
| `Warn.md`    | 注意事项             | `<mark class="warn">占位符</mark>`        |
| `Stress.md`  | 重点强调             | `<mark class="stress">占位符</mark>`      |
| `Gray.md`    | 灰色标记             | `<mark class="gray">占位符</mark>`        |
| `Dark.md`    | 深色标记             | `<mark class="dark">占位符</mark>`        |
| `Key.md`     | 显示键帽或快捷键     | `<button class="__key">占位符</button>`   |
| `File.md`    | 标注代码示例的文件名 | `<div class="__single_file">占位符</div>` |

````markdown
<mark class="tip">先检查输入</mark>，再调用 `validate`。

按下 <button class="__key">Ctrl</button> + <button class="__key">P</button> 打开命令面板。

<div class="__single_file">index.js</div>

```js
validate(input);
```
````

### 用模板快速插入

1. 在知识库的模板目录（例如 `_templates/`）中，按上表文件名新建常用模板。每个文件粘贴对应的一行 HTML。
2. 在「设置 → 核心插件」中启用「模板」，然后在「设置 → 模板」中选择该目录。
3. 在笔记中将光标放到目标位置，从命令面板执行「插入模板」，选中模板后替换「占位符」。经常使用时，可在「设置 → 快捷键」为「插入模板」绑定按键。

已在使用 `General.md`、`Tip.md` 等同名模板时，可以直接复用里面的 HTML。 [Obsidian 模板官方说明](https://help.obsidian.md/plugins/templates)

## 本地开发

在主题目录使用 Node.js 22.12+ 与 npm。编辑 `src/` 中对应模块，首次构建前运行 `npm ci`。构建会在根目录生成供安装使用的压缩版 `theme.css`，以及按层叠顺序合并的可读版 [theme.source.css](theme.source.css)。两个产物都原样保留 Style Settings 配置。

样式按作用区域维护，文件使用小写英文和连字符命名。目录组织参考 [Minimal 的源码入口](https://github.com/kepano/obsidian-minimal/blob/master/src/scss/index.scss)。

| 目录                  | 样式范围               | 示例文件                                                            |
| --------------------- | ---------------------- | ------------------------------------------------------------------- |
| `src/variables/`    | 全局变量、明暗模式配色 | `root.css`、`theme.css`                                         |
| `src/app/`          | 工作区与窗格背景       | `workspace.css`                                                   |
| `src/components/`   | 应用界面组件           | `modals.css`、`popovers.css`                                    |
| `src/content/`      | 笔记正文元素           | `headings.css`、`code.css`、`blockquotes.css`、`tables.css` |
| `src/features/`     | 自定义标记和跨组件功能 | `keyboard-keys.css`、`reduced-motion.css`                       |
| `src/plugins-core/` | Obsidian 核心插件      | `file-explorer.css`、`graph.css`                                |
| `src/plugins/`      | 第三方插件与编辑器集成 | `style-settings.css`、`monaco-editor.css`                       |

新增模块时，在 [src/modules.json](src/modules.json) 按所需级联顺序加入路径。`watch` 会响应子目录 CSS 和清单的修改。修改现有模块直接保存即可。

| 命令                         | 用途                                         |
| ---------------------------- | -------------------------------------------- |
| `npm run build`            | 按固定顺序合并样式，生成两份 CSS       |
| `npm run watch`            | 启动时构建一次，此后每次保存模块都会重新构建 |
| `npm ci`、`npm run lint` | 安装锁定依赖，检查模块与可读产物     |

在测试知识库选中 Ripple 后，可用 `npm run watch` 配合 Obsidian 热加载预览。正式发布前重新构建，并将两份产物随源码纳入版本管理。

## 发布准备

manifest 声明的最低 Obsidian 版本为 1.10.6。发布前在最低版本和目标平台检查明暗配色、阅读视图、实时预览、窄屏以及可选插件组合，并核实内嵌素材的许可。保留仓库的 [LICENSE](LICENSE)。

准备 16:9 主题实拍预览图（建议 512 × 288），核对 `versions.json`、`manifest.json` 与版本标签。仓库现有工作流会按标签创建附带 `manifest.json`、`theme.css` 的草稿 Release。公开该 Release 后，通过社区目录提交主题。[主题规范](https://docs.obsidian.md/Themes/App+themes/Theme+guidelines) · [主题提交指南](https://docs.obsidian.md/themes/app-themes/submit-theme)
