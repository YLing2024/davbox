// FlClash 设计令牌与 antd 主题桥接的断言。
// 改错任一令牌值或 antd token 映射时，这里应变红。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildAntdTheme } from '../src/antdTheme.ts'

const tokensCss = readFileSync(
  fileURLToPath(new URL('../src/styles/tokens.css', import.meta.url)),
  'utf8',
)

test('tokens.css：浅色与深色令牌齐全，色值/圆角/阴影与 FlClash 规范一致', () => {
  const required = [
    '--davbox-bg',
    '--davbox-surface',
    '--davbox-surface-2',
    '--davbox-surface-3',
    '--davbox-text',
    '--davbox-text-2',
    '--davbox-text-3',
    '--davbox-line',
    '--davbox-accent',
    '--davbox-accent-strong',
    '--davbox-accent-soft',
    '--davbox-on-accent',
    '--davbox-success',
    '--davbox-warning',
    '--davbox-error',
    '--davbox-shadow',
    '--davbox-shadow-lg',
    '--davbox-blob-mint',
    '--davbox-blob-lav',
    '--davbox-blob-peach',
  ]
  for (const name of required) {
    const occurrences = tokensCss.split(`${name}:`).length - 1
    // 浅色 :root 1 处 + 显式深色 1 处 + 系统暗色媒体查询 1 处
    assert.equal(occurrences, 3, `${name} 应在浅色、深色属性与系统暗色块各出现一次`)
  }
  assert.match(tokensCss, /--davbox-bg:\s*#F3F5F9/)
  assert.match(tokensCss, /--davbox-bg:\s*#14161A/)
  assert.match(tokensCss, /--davbox-accent:\s*#F26B1D/)
  assert.match(tokensCss, /--davbox-accent:\s*#4C8DFF/)
  assert.match(tokensCss, /--davbox-radius-card:\s*22px/)
  assert.match(tokensCss, /--davbox-radius-tile:\s*16px/)
  assert.match(tokensCss, /--davbox-radius-control:\s*12px/)
  assert.match(tokensCss, /--davbox-radius-pill:\s*999px/)
  assert.match(tokensCss, /@media \(prefers-color-scheme: dark\)/)
})

test('buildAntdTheme：浅色映射暖橙主色、圆角与控件高度', () => {
  const cfg = buildAntdTheme('light')
  assert.equal(cfg.cssVar, true)
  assert.equal(cfg.token?.colorPrimary, '#F26B1D')
  assert.equal(cfg.token?.colorPrimaryHover, '#E45F13')
  assert.equal(cfg.token?.colorBgContainer, '#FFFFFF')
  assert.equal(cfg.token?.colorBgLayout, 'transparent')
  assert.equal(cfg.token?.colorText, '#1B1F26')
  assert.equal(cfg.token?.colorBorderSecondary, '#E8ECF2')
  assert.equal(cfg.token?.borderRadius, 12)
  assert.equal(cfg.token?.borderRadiusLG, 22)
  assert.equal(cfg.token?.borderRadiusSM, 10)
  assert.equal(cfg.token?.controlHeight, 38)
  assert.equal(cfg.token?.colorTextLightSolid, undefined)
})

test('buildAntdTheme：深色映射亮蓝主色、语义软色与深色阴影', () => {
  const cfg = buildAntdTheme('dark')
  assert.equal(cfg.token?.colorPrimary, '#4C8DFF')
  assert.equal(cfg.token?.colorBgContainer, '#22242A')
  assert.equal(cfg.token?.colorText, '#F2F4F8')
  assert.equal(cfg.token?.colorSuccess, '#34D399')
  assert.equal(cfg.token?.colorWarning, '#FBBF24')
  assert.equal(cfg.token?.colorError, '#F87171')
  assert.equal(cfg.token?.colorBgMask, 'rgba(0, 0, 0, 0.5)')
  assert.equal(cfg.token?.boxShadow, '0 14px 36px rgba(0, 0, 0, 0.35)')
  assert.notEqual(cfg.algorithm, buildAntdTheme('light').algorithm)
})
