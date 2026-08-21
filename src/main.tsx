import { Component, type ErrorInfo, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { ConfigProvider, App as AntdApp } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import App from './App'
import './index.css'

dayjs.locale('zh-cn')

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info)
  }
  render() {
    const { error } = this.state
    if (error) {
      return (
        <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
          <h2>页面渲染出错</h2>
          <pre style={{ background: '#f5f5f5', padding: 16, borderRadius: 4, overflow: 'auto', whiteSpace: 'pre-wrap' }}>
            {error.toString()}
            {error.stack ? `\n${error.stack}` : ''}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

const theme = {
  token: {
    colorPrimary: '#2f6bff',
    colorInfo: '#2f6bff',
    borderRadius: 4,
    fontFamily: "'PingFang SC', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  components: {
    Layout: {
      siderBg: '#1f2940',
      headerBg: '#ffffff',
      bodyBg: '#f5f7fb',
    },
    Menu: {
      darkItemBg: '#1f2940',
      darkSubMenuItemBg: '#182037',
      darkItemSelectedBg: '#2f6bff',
    },
  },
}

// 全局错误兜底
window.addEventListener('unhandledrejection', (event) => {
  console.error('[unhandledrejection]', event.reason)
})

window.addEventListener('error', (event) => {
  console.error('[window error]', event.message)
})

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <HashRouter>
      <ConfigProvider locale={zhCN} theme={theme}>
        <AntdApp>
          <App />
        </AntdApp>
      </ConfigProvider>
    </HashRouter>
  </ErrorBoundary>,
)
