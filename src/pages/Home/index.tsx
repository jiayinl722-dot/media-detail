import {
  RocketOutlined,
  FileProtectOutlined,
  AppstoreOutlined,
  ClusterOutlined,
  CheckSquareOutlined,
  TableOutlined,
  FormOutlined,
  ProfileOutlined,
  BarChartOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons'
import { Button, Statistic, Card, List, Tag } from 'antd'
import './style.css'

const stats = [
  { title: '原型项目', value: 12, suffix: '个', icon: <RocketOutlined />, color: '#9254de', bg: 'rgba(146,84,222,0.10)' },
  { title: '设计页面', value: 36, suffix: '页', icon: <FileProtectOutlined />, color: '#2f6bff', bg: 'rgba(47,107,255,0.10)' },
  { title: '复用组件', value: 58, suffix: '个', icon: <ClusterOutlined />, color: '#3cc79a', bg: 'rgba(60,199,154,0.10)' },
  { title: '待办事项', value: 5, suffix: '项', icon: <CheckSquareOutlined />, color: '#fa8c16', bg: 'rgba(250,140,22,0.10)' },
]

const shortcuts = [
  { title: '列表页原型', desc: '表格、筛选、分页', icon: <TableOutlined />, color: '#9254de' },
  { title: '表单页原型', desc: '表单校验与提交', icon: <FormOutlined />, color: '#2f6bff' },
  { title: '详情页原型', desc: '多卡片详情布局', icon: <ProfileOutlined />, color: '#3cc79a' },
  { title: '图表示例', desc: '数据可视化图表', icon: <BarChartOutlined />, color: '#fa8c16' },
]

const recentActions = [
  { name: '新建「媒资详情」原型', type: '新建', time: '5 分钟前', color: 'processing' },
  { name: '更新「搜索页」交互逻辑', type: '更新', time: '1 小时前', color: 'success' },
  { name: '评审「列表页」视觉稿', type: '评审', time: '3 小时前', color: 'warning' },
  { name: '归档「登录页」旧版本', type: '归档', time: '昨天 18:30', color: 'default' },
  { name: '导出「统计看板」组件包', type: '导出', time: '前天 10:12', color: 'purple' },
]

export default function Home() {
  return (
    <div className="home-page">
      {/* 欢迎横幅 */}
      <section className="home-banner">
        <div className="home-banner-glow" />
        <div className="home-banner-content">
          <div className="home-banner-badge">
            <RocketOutlined /> 独立原型工程
          </div>
          <h1 className="home-banner-title">欢迎来到原型工坊</h1>
          <p className="home-banner-desc">
            一个与媒资人物库完全隔离的独立 React + Vite + antd 原型工程，用于快速搭建和验证页面原型，
            不依赖任何业务数据与后端服务。
          </p>
          <div className="home-banner-actions">
            <Button className="home-banner-btn-primary" icon={<RocketOutlined />}>
              开始新原型
            </Button>
            <Button className="home-banner-btn-ghost" icon={<BarChartOutlined />}>
              查看工程概览
            </Button>
          </div>
        </div>
        <div className="home-banner-deco">
          <AppstoreOutlined />
        </div>
      </section>

      {/* 数据概览统计卡 */}
      <section className="home-stats">
        {stats.map((s) => (
          <Card key={s.title} className="home-stat-card" bordered={false}>
            <div className="home-stat-inner">
              <div className="home-stat-icon" style={{ background: s.bg, color: s.color }}>
                {s.icon}
              </div>
              <Statistic
                title={s.title}
                value={s.value}
                suffix={s.suffix}
                valueStyle={{ fontSize: 26, fontWeight: 600, color: 'rgba(0,0,0,0.85)' }}
              />
            </div>
          </Card>
        ))}
      </section>

      {/* 快捷入口 + 最近操作 */}
      <section className="home-grid">
        <Card
          className="home-card"
          title={
            <span className="home-card-title">
              <AppstoreOutlined style={{ color: '#9254de', marginRight: 8 }} />
              快捷入口
            </span>
          }
          extra={
            <Button type="link" size="small" style={{ fontSize: 12 }}>
              全部 <ArrowRightOutlined />
            </Button>
          }
          bordered={false}
        >
          <div className="home-shortcuts">
            {shortcuts.map((s) => (
              <div className="home-shortcut" key={s.title}>
                <div className="home-shortcut-icon" style={{ color: s.color, background: `${s.color}1a` }}>
                  {s.icon}
                </div>
                <div className="home-shortcut-meta">
                  <div className="home-shortcut-title">{s.title}</div>
                  <div className="home-shortcut-desc">{s.desc}</div>
                </div>
                <ArrowRightOutlined className="home-shortcut-arrow" />
              </div>
            ))}
          </div>
        </Card>

        <Card
          className="home-card"
          title={
            <span className="home-card-title">
              <RocketOutlined style={{ color: '#2f6bff', marginRight: 8 }} />
              最近操作
            </span>
          }
          extra={<Button type="link" size="small" style={{ fontSize: 12 }}>查看全部</Button>}
          bordered={false}
        >
          <List
            className="home-recent"
            dataSource={recentActions}
            renderItem={(item) => (
              <List.Item className="home-recent-item">
                <div className="home-recent-main">
                  <span className="home-recent-name">{item.name}</span>
                </div>
                <div className="home-recent-side">
                  <Tag color={item.color} style={{ marginInlineEnd: 0 }}>
                    {item.type}
                  </Tag>
                  <span className="home-recent-time">{item.time}</span>
                </div>
              </List.Item>
            )}
          />
        </Card>
      </section>
    </div>
  )
}
