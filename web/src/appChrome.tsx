/**
 * @file 管理端 / 文件页共用顶栏：品牌符号、当前账号胶囊、主题三态切换与页面操作。
 * 顶栏吸顶且透明融合；窄屏（< 768px）把主题切换与操作收进右侧抽屉，避免挤坏布局。
 * 不变量：不改主题持久化键 theme_mode，不隐藏任何操作入口。
 */
import { useEffect, useState, type ReactNode } from 'react'
import { Button, Drawer, Layout, Segmented, Space } from 'antd'
import { IconMenu } from './icons'
import { useThemeMode, type ThemeMode } from './theme'

const { Header } = Layout

const THEME_OPTIONS: { label: string; value: ThemeMode }[] = [
  { label: '自动', value: 'auto' },
  { label: '亮色', value: 'light' },
  { label: '暗色', value: 'dark' },
]

/**
 * 主题三态切换控件（自动 / 亮色 / 暗色），呈现为胶囊分段器。
 *
 * @param block - 是否占满容器宽度；抽屉与窄屏顶栏用 `true`，桌面顶栏用默认值 `false`。
 * @remarks 取值来自 `theme.ts` 的 `useThemeMode()`，持久化键为 `localStorage.theme_mode`；
 * 不得在此组件内自行读写存储或绕过 `theme.ts` 的 `auto` 监听。
 */
export function ThemeToggle({ block = false }: { block?: boolean }) {
  const { mode, setMode } = useThemeMode()
  return (
    <Segmented
      block={block}
      value={mode}
      options={THEME_OPTIONS}
      onChange={(value) => setMode(value as ThemeMode)}
    />
  )
}

/**
 * 订阅媒体查询判断是否处于窄屏；SSR 或无 `matchMedia` 环境按桌面处理。
 *
 * @param query - 媒体查询字符串，默认 `< 768px`，与顶栏抽屉断点保持一致。
 * @returns 当前是否命中窄屏；组件卸载时移除监听，避免泄漏。
 */
function useIsNarrow(query = '(max-width: 767px)'): boolean {
  const [narrow, setNarrow] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setNarrow(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return narrow
}

/**
 * 管理端 / 文件页共用的吸顶顶栏：品牌、当前账号胶囊、主题切换与页面操作。
 *
 * @param title - 品牌名（固定 `davbox`），显示为顶栏品牌标题。
 * @param tag - 页面标识（`管理` / `文件`），显示为淡色胶囊标签。
 * @param who - 已登录账号名；渲染为用户胶囊，窄屏超长时用 `.davbox-who` 省略并保留 title。
 * @param actions - 页面级操作按钮；窄屏收进右侧抽屉，桌面放顶栏右侧。
 * @remarks 窄屏（<768px）把主题切换与 `actions` 收进右侧 24px 圆角抽屉，不隐藏入口；
 * 品牌符号与顶栏外壳样式分别为 `.brand` / `.davbox-topbar`，由 styles/shell.css 提供。
 */
export function AppHeader({
  title,
  tag,
  who,
  actions,
}: {
  title: string
  tag: string
  who?: string
  actions?: ReactNode
}) {
  const narrow = useIsNarrow()
  const [open, setOpen] = useState(false)
  const avatar = who ? Array.from(who.trim())[0]?.toUpperCase() ?? '' : ''

  return (
    <Header className="davbox-topbar">
      <div className="brand">
        <svg
          className="brand-mark"
          width={20}
          height={20}
          viewBox="0 0 512 512"
          aria-hidden="true"
        >
          <path
            d="M 256 96 A 160 160 0 0 1 416 256"
            fill="none"
            stroke="currentColor"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            className="brand-mark-accent"
            d="M 256 416 A 160 160 0 0 1 96 256"
            fill="none"
            stroke="currentColor"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M 416 200 l 0 56 l -56 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="brand-mark-accent"
            d="M 96 312 l 0 -56 l 56 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="brand-title">{title}</span>
        <span className="brand-tag">{tag}</span>
      </div>
      {who ? (
        <span className="user-pill" title={who}>
          <span className="user-avatar" aria-hidden="true">
            {avatar}
          </span>
          <span className="davbox-who" title={who}>
            {who}
          </span>
        </span>
      ) : null}
      <div className="topbar-spacer" />
      {narrow ? (
        <>
          <Button
            className="nav-toggle"
            type="text"
            aria-label="菜单"
            icon={<IconMenu />}
            onClick={() => setOpen(true)}
          />
          <Drawer
            className="davbox-nav-drawer"
            open={open}
            placement="right"
            width={280}
            onClose={() => setOpen(false)}
          >
            <Space direction="vertical" size="middle" className="davbox-drawer-body" style={{ width: '100%' }}>
              <ThemeToggle block />
              {actions}
            </Space>
          </Drawer>
        </>
      ) : (
        <div className="topbar-actions">
          <ThemeToggle />
          {actions}
        </div>
      )}
    </Header>
  )
}
