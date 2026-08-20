import { useMemo, useState } from 'react'
import { Layout, Menu, Breadcrumb, Button, Avatar } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  HomeOutlined,
  DashboardOutlined,
  AppstoreOutlined,
  VideoCameraOutlined,
  TeamOutlined,
  DatabaseOutlined,
  SearchOutlined,
  FileTextOutlined,
  PictureOutlined,
  TagOutlined,
  BarChartOutlined,
} from '@ant-design/icons'
import { Link, Outlet, useLocation } from 'react-router-dom'
import './style.css'

const { Sider, Header, Content } = Layout

interface BreadcrumbItem {
  title: string
  path?: string
}

// 根据当前路径计算面包屑
function useBreadcrumbs(pathname: string): BreadcrumbItem[] {
  if (pathname === '/' || pathname === '/home') {
    return [{ title: '首页' }, { title: '原型总览' }]
  }
  if (pathname.startsWith('/media-detail')) {
    return [
      { title: '首页', path: '/' },
      { title: '媒资管理' },
      { title: '媒资查询' },
      { title: '媒资详情' },
    ]
  }
  return [{ title: '首页', path: '/' }, { title: '原型总览' }]
}

// 根据路径计算菜单选中与展开状态
function useMenuState(pathname: string) {
  return useMemo(() => {
    if (pathname.startsWith('/media-detail')) {
      return { selected: ['media-query'], open: ['media-management'] }
    }
    if (pathname === '/' || pathname === '/home') {
      return { selected: ['home'], open: [] }
    }
    return { selected: [], open: [] }
  }, [pathname])
}

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const breadcrumbs = useBreadcrumbs(location.pathname)
  const { selected, open } = useMenuState(location.pathname)

  return (
    <Layout className="app-layout">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        theme="dark"
        width={220}
        collapsedWidth={64}
        className="app-sider"
      >
        <div className="app-logo">
          <span className="app-logo-icon">M</span>
          {!collapsed && <span className="app-logo-text">海外媒资</span>}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={selected}
          defaultOpenKeys={open}
          inlineIndent={18}
          className="app-menu"
          items={[
            {
              key: 'home',
              icon: <DashboardOutlined />,
              label: <Link to="/">Dashboard</Link>,
            },
            {
              key: 'recommend',
              icon: <AppstoreOutlined />,
              label: '推荐管理',
            },
            {
              key: 'media-management',
              icon: <VideoCameraOutlined />,
              label: '媒资管理',
              children: [
                {
                  key: 'actor-library',
                  icon: <TeamOutlined />,
                  label: <Link to="/actor-library">演员库</Link>,
                },
                {
                  key: 'media-library',
                  icon: <DatabaseOutlined />,
                  label: <Link to="/media-library">媒资库</Link>,
                },
                {
                  key: 'media-query',
                  icon: <SearchOutlined />,
                  label: <Link to="/media-detail">媒资查询</Link>,
                },
                {
                  key: 'subtitle',
                  icon: <FileTextOutlined />,
                  label: <Link to="/subtitle">字幕管理</Link>,
                },
                {
                  key: 'chart',
                  icon: <PictureOutlined />,
                  label: <Link to="/chart">制图管理</Link>,
                },
              ],
            },
            {
              key: 'tag-management',
              icon: <TagOutlined />,
              label: <Link to="/tag">标签管理</Link>,
            },
            {
              key: 'data-management',
              icon: <BarChartOutlined />,
              label: <Link to="/data">数据管理</Link>,
            },
          ]}
        />
      </Sider>

      <Layout>
        <Header className="app-header">
          <Button
            type="text"
            className="app-header-trigger"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ marginRight: 16 }}
          />
          <Breadcrumb
            className="app-header-breadcrumb"
            items={breadcrumbs.map((item) =>
              item.path ? { title: <Link to={item.path}>{item.title}</Link> } : { title: item.title },
            )}
          />
          <div className="app-header-right">
            <span className="app-home-icon" title="Home">
              <HomeOutlined />
            </span>
            <span className="app-username">林嘉音</span>
            <Avatar size={28} className="app-avatar app-avatar-gradient">
              L
            </Avatar>
          </div>
        </Header>

        <Content className="app-content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
