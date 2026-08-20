import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { ConfigProvider, App as AntdApp } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import App from './App'
import './index.css'

dayjs.locale('zh-cn')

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
  <HashRouter>
    <ConfigProvider locale={zhCN} theme={theme}>
      <AntdApp>
        <App />
      </AntdApp>
    </ConfigProvider>
  </HashRouter>,
)
