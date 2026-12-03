import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'

const navigation = [
  { to: '/', label: '首页', icon: 'home', end: true },
  { to: '/clinical', label: '临床模拟', icon: 'clinical' },
  { to: '/research', label: '科研实验室', icon: 'research' },
  { to: '/profile', label: '个人档案', icon: 'profile' },
  { to: '/model', label: '模型说明', icon: 'model' },
]

const pageTitles = {
  '/': '学习工作台',
  '/clinical': '临床模拟',
  '/research': '科研实验室',
  '/profile': '个人档案',
  '/model': '模型说明',
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const pageTitle = pageTitles[location.pathname] ?? '学习工作台'

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="app-shell">
      <aside className={`sidebar${menuOpen ? ' sidebar--open' : ''}`}>
        <div className="sidebar__brand-row">
          <Link to="/" className="brand" aria-label="虚拟医生模拟器首页">
            <span className="brand__mark">
              <Icon name="heart" size={25} />
            </span>
            <span>
              <strong>虚拟医生模拟器</strong>
              <small>Virtual Physician Simulator</small>
            </span>
          </Link>
          <button
            type="button"
            className="icon-button sidebar__close"
            onClick={() => setMenuOpen(false)}
            aria-label="关闭导航菜单"
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="sidebar__phase">
          <span className="sidebar__phase-dot" />
          <span>第 1 天 · 项目骨架</span>
        </div>

        <nav className="sidebar__nav" aria-label="主导航">
          <p className="sidebar__label">工作台</p>
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-item${isActive ? ' nav-item--active' : ''}`}
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__notice">
          <Icon name="shield" size={20} />
          <div>
            <strong>医学教学原型</strong>
            <p>简化模型仅用于机制学习，不用于真实临床决策。</p>
          </div>
        </div>

        <Link to="/profile" className="sidebar__profile">
          <span className="avatar">医</span>
          <span className="sidebar__profile-copy">
            <strong>医学生</strong>
            <small>成长档案待建立</small>
          </span>
          <Icon name="arrow" size={17} />
        </Link>
      </aside>

      {menuOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="关闭导航菜单"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <div className="app-main">
        <header className="topbar">
          <div className="topbar__left">
            <button
              type="button"
              className="icon-button menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="打开导航菜单"
              aria-expanded={menuOpen}
            >
              <Icon name="menu" />
            </button>
            <div>
              <span className="topbar__kicker">Virtual Physician Simulator</span>
              <strong className="topbar__title">{pageTitle}</strong>
            </div>
          </div>
          <Link to="/model" className="topbar__link">
            <Icon name="shield" size={17} />
            <span>教学模型</span>
          </Link>
        </header>

        <main className="page-content">
          <Outlet />
        </main>

        <footer className="app-footer">
          <span>虚拟医生模拟器 · 医学教育交互项目</span>
          <span>Day 01 / 10 · 基础框架</span>
        </footer>
      </div>
    </div>
  )
}
