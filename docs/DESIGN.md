# davbox 前端设计语言（FlClash 风格）

> 适用范围：`web/` 管理端（`/admin`）与应用账号文件页（`/`）。
> 视觉规范与参考实现 `admin-web` 对齐：浅色暖橙、深色亮蓝、柔和光斑背景、大圆角卡片、胶囊控件。
> 唯一色值来源是 `web/src/styles/tokens.css`（CSS 变量前缀 `--davbox-`）与 `web/src/antdTheme.ts`
> （antd token 桥接）；其它 CSS / TSX 一律引用 `var(--davbox-*)` 或 antd 映射后的 `--ant-*`。
> 不变量：不改后端行为、接口、路由、文案与交互逻辑；不新增依赖；不引入外部字体或图标库。

## 1. 设计原则

- **柔和光斑背景**：浅色为灰白底 `#F3F5F9` + 左上薄荷绿 / 右上淡紫 / 左下蜜桃色静态径向渐变；
  深色为深灰底 `#14161A` + 低透明度蓝绿 / 靛紫 / 暖橙光晕。光斑用固定伪元素绘制，不做动画。
- **大圆角卡片**：卡片 22px 圆角、无硬边框、轻投影；表格外框 16px 圆角；内嵌块与提示 16px；
  控件 12px；胶囊（分段选择器、标签、分页、顶栏操作、弹窗按钮等）999px。
- **胶囊控件**：分段选择器选中项为强调色底 + `on-accent` 文字；输入框用 `surface-2` 软底无硬边框；
  Switch 选中为强调色；主按钮用强调色 + 深色文字（浅色）/ 白字（深色）。
- **页面骨架与层级**：顶栏透明融合、吸顶且保留全部入口；内容区居中限宽 1080px、窄屏单列；
  长账号名 / 路径用 `.davbox-ellipsis` / `.davbox-who` 省略并保留 `title`。
- **轻动效**：hover / 聚焦过渡 150–180ms `ease`；`prefers-reduced-motion` 下全局关闭过渡与动画。
- **窄屏不隐藏导航**：< 768px 顶栏保留「菜单」按钮，主题三态与页面操作进入右侧 24px 圆角抽屉；
  < 992px 或 `pointer: coarse` 下表单控件与按钮抬到可触摸尺寸，表格只在容器内横向滚动。

## 2. 主题机制

- 三态偏好：`auto`（跟随系统 `prefers-color-scheme`）/ `light` / `dark`，默认 `auto`，
  持久化在 `localStorage.theme_mode`，逻辑在 `web/src/theme.ts`。
- 首屏由 `web/index.html` 内联脚本在 React 挂载前写入 `<html data-theme="light|dark">`、
  `html.style.colorScheme` 与 `meta[name="color-scheme"]`，避免刷新闪白 / 闪暗。
- `auto` 时监听 `window.matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时跟随；
  读取失败、值非法或 `localStorage` 不可用时回退 `auto`，不抛错、不白屏。
- CSS 令牌：`:root` 为浅色默认；`html[data-theme='dark']` 覆盖显式深色；
  `@media (prefers-color-scheme: dark)` 下 `html:not([data-theme='light'])` 覆盖「系统暗色且未手动选亮色」。
- antd：`ConfigProvider` 使用 `buildAntdTheme(resolved)`，开启 `cssVar: true`，按主题选择
  `defaultAlgorithm` / `darkAlgorithm`，并把调色板映射到 `colorPrimary`、`colorBgContainer`、
  `colorText`、`colorBorder`、语义色、圆角（12 / 22 / 10 / 8）、`controlHeight: 38`、阴影等 token。
  不设置 `colorTextLightSolid`，浅色主按钮的深色文字由 `themes.css` 的 `.ant-btn-primary` 覆盖。
- 新颜色字面值只允许出现在 `tokens.css` 与 `antdTheme.ts`；`test/flclashStyles.test.ts` 会拦截回写。

## 3. 令牌表

### 3.1 颜色

| 变量 | 浅色 | 深色 | 用途 |
|---|---|---|---|
| `--davbox-bg` | `#F3F5F9` | `#14161A` | 页面底色 |
| `--davbox-blob-mint` | `rgba(208, 240, 230, 0.9)` | `rgba(40, 120, 110, 0.22)` | 背景光斑 1 |
| `--davbox-blob-lav` | `rgba(228, 219, 252, 0.8)` | `rgba(86, 70, 160, 0.26)` | 背景光斑 2 |
| `--davbox-blob-peach` | `rgba(252, 228, 208, 0.8)` | `rgba(140, 80, 40, 0.20)` | 背景光斑 3 |
| `--davbox-surface` | `#FFFFFF` | `#22242A` | 卡片 / 表格 / 弹窗表面 |
| `--davbox-surface-2` | `#F1F3F8` | `#2B2E36` | 内嵌块 / 输入底 / 轨道 / 表格 hover |
| `--davbox-surface-3` | `#E8EBF2` | `#353945` | 控件 hover / Switch 轨道底 |
| `--davbox-text` | `#1B1F26` | `#F2F4F8` | 主文字 |
| `--davbox-text-2` | `#6A7381` | `#A7AEBC` | 次级文字 / 说明 |
| `--davbox-text-3` | `#9AA2AE` | `#7A8290` | 三级文字 / 表头 / 占位符 |
| `--davbox-line` | `#E8ECF2` | `rgba(255, 255, 255, 0.08)` | 分隔线 / 描边 |
| `--davbox-accent` | `#F26B1D` | `#4C8DFF` | 强调色 |
| `--davbox-accent-hover` | `#E45F13` | `#6A9EFF` | 强调色 hover |
| `--davbox-accent-active` | `#C2410C` | `#79A7FF` | 强调色 active |
| `--davbox-accent-strong` | `#C2410C` | `#79A7FF` | 淡底上的强调文字 |
| `--davbox-accent-soft` | `#FFF0E4` | `rgba(76, 141, 255, 0.16)` | 强调色淡底 |
| `--davbox-on-accent` | `#2A1404` | `#FFFFFF` | 强调底上的文字 |
| `--davbox-success` / `--davbox-success-soft` | `#16A34A` / `#E6F6EC` | `#34D399` / `rgba(52, 211, 153, 0.14)` | 成功 |
| `--davbox-warning` / `--davbox-warning-soft` | `#C2740B` / `#FEF3D8` | `#FBBF24` / `rgba(251, 191, 36, 0.14)` | 警告 |
| `--davbox-error` / `--davbox-error-soft` | `#DC2626` / `#FDECEC` | `#F87171` / `rgba(248, 113, 113, 0.14)` | 错误 / 删除 |
| `--davbox-chart-2` | `#2BB6A8` | `#37C2B4` | 预留图表第二色 |
| `--davbox-mask` | `rgba(20, 30, 46, 0.28)` | `rgba(0, 0, 0, 0.5)` | 弹窗 / 抽屉遮罩 |
| `--davbox-shadow` | `0 10px 30px rgba(20, 30, 46, 0.06), 0 1px 2px rgba(20, 30, 46, 0.04)` | `0 14px 36px rgba(0, 0, 0, 0.35)` | 卡片 / 表格阴影 |
| `--davbox-shadow-lg` | `0 18px 46px rgba(20, 30, 46, 0.12)` | `0 22px 60px rgba(0, 0, 0, 0.55)` | 浮层 / 抽屉 / 弹窗阴影 |

### 3.2 形状 / 间距 / 字体 / 动效

| 变量 | 值 | 说明 |
|---|---|---|
| `--davbox-radius-card` / `--davbox-radius-tile` / `--davbox-radius-control` / `--davbox-radius-pill` | `22px` / `16px` / `12px` / `999px` | 卡片 / 内嵌块与表格外框 / 控件 / 胶囊 |
| `--davbox-gap-card` / `--davbox-gap-section` | `16px` / `24px` | 卡片间距 / 大区块间距 |
| `--davbox-content-padding` | `24px 30px 32px`（窄屏 `16px 16px 28px`） | 内容区桌面内边距 |
| `--davbox-card-padding` | `20px` | 卡片内边距（登录卡 24px） |
| `--davbox-font-body` | Inter + 系统字体栈 | 正文；不引入外部字体文件 |
| `--davbox-font-display` | Inter Tight + Inter + 系统字体栈 | 品牌 / 标题 / 大数字；数字 `tabular-nums` |
| `--davbox-font-mono` | JetBrains Mono + 等宽字体栈 | 代码 / 路径 / 弹窗内等宽信息 |
| `--davbox-dur-fast` / `--davbox-dur` / `--davbox-ease` | `150ms` / `180ms` / `ease` | 过渡节奏 |

## 4. 样式分区与加载顺序

`web/src/styles.css` 是唯一入口：先按层叠顺序 `@import` 分区文件，再写窄屏 / 触摸断点收口。

1. `styles/tokens.css`（设计令牌唯一真源，含显式深色与系统暗色两套覆盖）
2. `styles/base.css`（原生基础：`color-scheme`、滚动条、选区、焦点圈、`overflow-x: clip`、减少动效）
3. `styles/shell.css`（光斑背景、透明顶栏、品牌标签、用户胶囊、窄屏抽屉、内容容器）
4. `styles/themes.css`（antd 组件基调：卡片、分段、输入、按钮、工具栏 / 面包屑、表格、Tabs）
5. `styles/overlays.css`（浮层与状态控件：弹窗 / 抽屉、下拉 / 提示、Tag / Alert、设置 / 连接面板、Switch / Slider / Progress）
6. `styles.css` 内联收口：禁用行弱化、拖拽高亮、<992px / `pointer: coarse` 触摸尺寸、窄屏省略号与固定列静态化

## 5. 外壳与组件约定

- **顶栏**（`AppHeader`，`web/src/appChrome.tsx`）：`.davbox-topbar` 吸顶透明融合，左侧品牌符号
  `.brand-mark`（使用 `currentColor` 与 `--davbox-accent`，不再硬编码旧蓝色）+ 品牌名 + 淡色标签
  `.brand-tag`；有账号时渲染 `.user-pill`（首字母头像 `.user-avatar` + `.davbox-who`）；右侧为胶囊主题
  切换与页面操作。窄屏（< 768px）改为「菜单」按钮 + 右侧 `.davbox-nav-drawer` 抽屉，不隐藏控件。
- **登录卡**：`.davbox-auth-card` 宽 380px、`max-width: 100%`、22px 圆角、`surface` 背景与大阴影。
- **列表页**：工具栏 `.davbox-toolbar`（胶囊按钮、窄屏自动换行）；表格外层 `.davbox-table-card`
  负责 16px 圆角、表面与阴影，表头透明、表头字 12px `text-3`、无竖线、行 hover `surface-2`。
- **固定列**：桌面固定列用 `--davbox-surface` / hover `--davbox-surface-2` 不透明底遮住滚动内容；
  < 992px 下 `.ant-table-cell-fix-*` 强制 `position: static` 并移除阴影，改由表格内部横向滚动，避免遮挡。
- **弹窗 / 设置面板**：模态 20px 圆角、`surface` 背景、`--davbox-shadow-lg`、模糊遮罩；
  连接信息 `ConnModal` 用 16px 圆角描述表与等宽 code；设置 `SettingsModal` 标签 13px/600、
  文本域软底 12px 圆角、按钮胶囊化；窄屏弹窗 `max-width: calc(100vw - 24px)`。
- **文件页**：面包屑 `.davbox-breadcrumb` 为胶囊浮条，可换行；拖拽区与表格共用 `.davbox-table-card`，
  拖拽高亮保留 `.davbox-drop-active`。

## 6. 响应式与可访问性

- 390×844 验收：页面无横向溢出（`html/body` 使用 `overflow-x: clip`，弹窗/表格/容器均 `max-width: 100%`）；
  顶栏品牌、用户胶囊与菜单按钮不互相挤压；表格在 `ant-table-content` 内部横向滚动。
- 触摸目标（`max-width: 991px` 或 `pointer: coarse`）：文字按钮 ≥ 44px 高、图标按钮 ≥ 40×40、
  表单控件 ≥ 44px 高且字号 ≥ 16px、行内操作间距 ≥ 8px、Switch 伪元素命中区扩到 44px 且不改可见尺寸。
- 可访问性：浅色强调底上的文字使用深色 `--davbox-on-accent`，正文对比度 AA；状态不仅靠颜色表达
  （保留文字/数字/标签）；`prefers-reduced-motion` 关闭动效；键盘焦点圈保留。
- 测试：`test/designTokens.test.ts`（令牌与 antd 映射）、`test/flclashStyles.test.ts`（颜色字面值守卫、
  样式分区与页面类接入）、`test/responsive.test.ts`（触摸尺寸、字号 ≥12px、窄屏省略与固定列收口）。
