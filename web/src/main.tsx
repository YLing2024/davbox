import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App as AntApp, ConfigProvider } from 'antd'
import zhCN from 'antd/es/locale/zh_CN'
import { AdminPage } from './admin/AdminPage'
import { buildAntdTheme } from './antdTheme'
import { ClientPage } from './client/ClientPage'
import { useThemeMode } from './theme'
import './styles.css'

const path = window.location.pathname
const isAdmin = path === '/admin' || path.startsWith('/admin/')

// FlClash 设计语言：主题桥接把 tokens.css 的调色板映射进 antd，并随三态主题切换算法。
function Root() {
  const { resolved } = useThemeMode()
  return (
    <ConfigProvider locale={zhCN} theme={buildAntdTheme(resolved)}>
      <AntApp>{isAdmin ? <AdminPage /> : <ClientPage />}</AntApp>
    </ConfigProvider>
  )
}

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Root />
    </StrictMode>,
  )
}
