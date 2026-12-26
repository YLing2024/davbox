# 可复用组件登记表

管理端（`web/`）采用 FlClash 风格设计语言：色值 / 圆角 / 阴影统一来自 `src/styles/tokens.css`
（`--davbox-*`），antd 映射在 `src/antdTheme.ts`，组件与样式分区规范见 `docs/DESIGN.md`。
组件不新造颜色 / 圆角 / 阴影字面值，外观通过语义 class 与设计令牌组合。

| 组件 | 用途 | 关键 props / 事件 | 最小示例 | 注意事项 |
|---|---|---|---|---|
| `AppHeader` | 管理端 / 文件页共用的吸顶顶栏：品牌符号 + 淡色标签、当前账号胶囊、主题切换与页面操作 | `title: string`、`tag: string`、`who?: string`（窄屏超长自动省略）、`actions?: ReactNode` | `<AppHeader title="davbox" tag="管理" actions={<Button>设置</Button>} />` | 窄屏（< 768px）把主题切换与 `actions` 收进右侧 24px 圆角抽屉，不隐藏入口；`who` 用 `.user-pill` + `.davbox-who` 省略并保留 `title`；品牌符号使用 `currentColor` / `--davbox-accent` |
| `ThemeToggle` | 三态主题切换（自动 / 亮色 / 暗色），胶囊分段器形态 | `block?: boolean`（默认 `false`，抽屉/窄屏传 `true`） | `<ThemeToggle block />` | 状态由 `theme.ts` 的 `useThemeMode()` 管理，持久化键 `localStorage.theme_mode`；`auto` 实时跟随系统，不得在此组件内自行读写存储 |

## 样式类约定

- 外壳与顶栏：`.app-shell`（光斑背景）、`.davbox-topbar`、`.brand`、`.brand-tag`、`.user-pill`、`.davbox-nav-drawer`。
- 页面与内容：`.davbox-content`、`.davbox-content-centered`、`.davbox-container`、`.davbox-auth-card`。
- 列表与操作：`.davbox-toolbar`、`.davbox-table-card`、`.davbox-breadcrumb`、`.davbox-inline-form-card`、`.davbox-drop-active`。
- 弹窗：`.davbox-settings-modal`、`.davbox-conn-modal`、`.davbox-prompt-modal`。
