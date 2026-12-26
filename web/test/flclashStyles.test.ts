// FlClash 样式分区与组件接入的静态断言。
// 把颜色字面值写回组件、删掉外壳光斑或窄屏固定列收口规则时，这里应变红。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const srcRoot = fileURLToPath(new URL('../src', import.meta.url))

function readSrc(rel: string): string {
  return readFileSync(join(srcRoot, rel), 'utf8')
}

function collectSourceFiles(dir: string, out: string[]): void {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) collectSourceFiles(full, out)
    else if (entry.endsWith('.css') || entry.endsWith('.tsx') || entry.endsWith('.ts')) out.push(full)
  }
}

test('样式与组件源码：颜色字面值只允许出现在 tokens.css 与 antdTheme.ts', () => {
  const files: string[] = []
  collectSourceFiles(srcRoot, files)
  const colorLiteral = /#[0-9a-fA-F]{3,8}\b|rgba?\(/g
  const hits: string[] = []
  for (const file of files) {
    if (file.endsWith('/styles/tokens.css') || file.endsWith('/antdTheme.ts')) continue
    const matches = readFileSync(file, 'utf8').match(colorLiteral)
    if (matches) hits.push(`${file.slice(srcRoot.length)}: ${matches.join(', ')}`)
  }
  assert.deepEqual(hits, [])
})

test('外壳与组件样式：光斑 / 胶囊 / 卡片 / 固定列收口规则齐全', () => {
  const styles = readSrc('styles.css')
  const shell = readSrc('styles/shell.css')
  const themes = readSrc('styles/themes.css')
  const overlays = readSrc('styles/overlays.css')
  const base = readSrc('styles/base.css')
  assert.match(styles, /@import '\.\/styles\/tokens\.css'/)
  assert.match(styles, /@import '\.\/styles\/base\.css'/)
  assert.match(styles, /@import '\.\/styles\/shell\.css'/)
  assert.match(styles, /@import '\.\/styles\/themes\.css'/)
  assert.match(styles, /@import '\.\/styles\/overlays\.css'/)
  assert.match(shell, /\.app-shell\.ant-layout::before/)
  assert.match(shell, /var\(--davbox-blob-mint\)/)
  assert.match(shell, /\.user-pill/)
  assert.match(shell, /\.brand-tag/)
  assert.match(themes, /\.davbox-table-card/)
  assert.match(themes, /\.ant-table-cell-fix-left[\s\S]*background:\s*var\(--davbox-surface\)/)
  assert.match(overlays, /\.davbox-settings-modal/)
  assert.match(styles, /\.ant-table-cell-fix-left[\s\S]*position:\s*static\s*!important/)
  assert.match(base, /overflow-x:\s*clip/)
  assert.match(base, /@media \(prefers-reduced-motion: reduce\)/)
})

test('页面挂载 FlClash 外壳、表格卡片与设置/连接弹窗类', () => {
  const admin = readSrc('admin/AdminPage.tsx')
  const client = readSrc('client/ClientPage.tsx')
  const chrome = readSrc('appChrome.tsx')
  assert.match(admin, /className="app-shell"/)
  assert.match(admin, /className="davbox-table-card"/)
  assert.match(admin, /className="davbox-settings-modal"/)
  assert.match(admin, /className="davbox-conn-modal"/)
  assert.match(admin, /className="davbox-auth-card"/)
  assert.match(client, /className="app-shell"/)
  assert.match(client, /className="davbox-breadcrumb"/)
  assert.match(client, /davbox-table-card/)
  assert.match(chrome, /className="davbox-topbar"/)
  assert.match(chrome, /className="brand-tag"/)
  assert.match(chrome, /className="user-pill"/)
})
