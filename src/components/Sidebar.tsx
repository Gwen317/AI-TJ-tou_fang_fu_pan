import { 
  LayoutDashboard, 
  BarChart3, 
  Film, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  
  const getActiveMenu = () => {
    if (location.pathname === '/') return 'dashboard'
    if (location.pathname.startsWith('/reports') || location.pathname === '/replay-analysis') return 'reports'
    if (location.pathname === '/material') return 'material'
    return 'dashboard'
  }
  
  const [activeMenu, setActiveMenu] = useState(getActiveMenu())
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set())
  
  const menuItems = [
    { id: 'dashboard', label: '全局指挥舱', icon: LayoutDashboard, path: '/' },
    { 
      id: 'reports', 
      label: '多维报表分析', 
      icon: BarChart3,
      children: [
        { id: 'project', label: '项目分析', path: '/reports/project' },
        { id: 'channel', label: '渠道分析', path: '/reports/channel' },
        { id: 'crowd', label: '人群包分析', path: '/reports/crowd' },
        { id: 'replay', label: '投放复盘分析', path: '/replay-analysis' }
      ]
    },
    { id: 'material', label: '智能素材引擎', icon: Film, path: '/material' },
    { id: 'settings', label: '配置管理', icon: Settings }
  ]
  
  // 当路径变化时，同步更新 activeMenu 状态
  useEffect(() => {
    const newActiveMenu = getActiveMenu()
    if (newActiveMenu !== activeMenu) {
      setActiveMenu(newActiveMenu)
    }
    // 如果当前路径匹配某个子菜单，自动展开父菜单
    menuItems.forEach(item => {
      if (item.children && item.children.some(child => child.path === location.pathname)) {
        setExpandedMenus(prev => new Set(prev).add(item.id))
      }
    })
  }, [location.pathname])

  return (
    <div className={`bg-dark-surface border-r border-dark-border transition-all duration-300 ${
      isOpen ? 'w-64' : 'w-20'
    } flex flex-col`}>
      {/* Logo区域 */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-dark-border">
        {isOpen && (
          <div className="flex flex-col">
            <span className="text-lg font-bold text-white">熵变智元</span>
            <span className="text-xs text-dark-textSecondary">智能营销中枢</span>
          </div>
        )}
        {!isOpen && (
          <div className="text-2xl font-bold text-white">熵</div>
        )}
        <button
          onClick={onToggle}
          className="p-1 rounded hover:bg-dark-card transition-colors"
        >
          {isOpen ? (
            <ChevronLeft className="w-5 h-5 text-dark-textSecondary" />
          ) : (
            <ChevronRight className="w-5 h-5 text-dark-textSecondary" />
          )}
        </button>
      </div>

      {/* 菜单项 */}
      <nav className="flex-1 py-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          // 判断父菜单是否激活：如果当前路径匹配父菜单路径，或者匹配任何子菜单路径
          const isParentActive = activeMenu === item.id || 
            (item.children && item.children.some(child => child.path === location.pathname))
          // 判断是否展开：如果菜单有子项，使用 expandedMenus 状态；否则使用 isParentActive
          const isExpanded = item.children 
            ? expandedMenus.has(item.id)
            : isParentActive
          // 判断是否应该显示子菜单：菜单栏打开且父菜单展开
          const shouldShowChildren = isOpen && item.children && isExpanded
          
          return (
            <div key={item.id}>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  if (item.children) {
                    // 如果有子菜单，切换展开/收起状态
                    setExpandedMenus(prev => {
                      const newSet = new Set(prev)
                      if (newSet.has(item.id)) {
                        newSet.delete(item.id)
                      } else {
                        newSet.add(item.id)
                      }
                      return newSet
                    })
                    setActiveMenu(item.id)
                  } else {
                    // 如果没有子菜单，直接导航
                    setActiveMenu(item.id)
                    if (item.path) {
                      navigate(item.path)
                    }
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 mb-1 transition-colors ${
                  isParentActive 
                    ? 'bg-dark-accent text-white' 
                    : 'text-dark-textSecondary hover:bg-dark-card hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span className="text-sm">{item.label}</span>}
              </button>
              
              {/* 子菜单 */}
              {shouldShowChildren && (
                <div className="ml-8 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={(e) => {
                        e.stopPropagation()
                        if (child.path) {
                          navigate(child.path)
                          // 保持父菜单激活状态，不改变 activeMenu 为子菜单 id
                          setActiveMenu(item.id)
                          // 确保父菜单保持展开
                          setExpandedMenus(prev => new Set(prev).add(item.id))
                        }
                      }}
                      className={`w-full text-left px-4 py-2 text-sm rounded transition-colors ${
                        location.pathname === child.path
                          ? 'bg-dark-accent text-white'
                          : 'text-dark-textSecondary hover:text-white hover:bg-dark-card'
                      }`}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}
