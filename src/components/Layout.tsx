import { ReactNode, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import FloatingAIButton from './FloatingAIButton'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  // 根据当前路由确定页面上下文
  const getPageContext = () => {
    if (location.pathname === '/') return '全局指挥舱'
    if (location.pathname === '/replay-analysis') return '投放复盘分析'
    if (location.pathname === '/reports/project') return '项目分析'
    if (location.pathname === '/reports/channel') return '渠道分析'
    if (location.pathname === '/reports/crowd') return '人群包分析'
    if (location.pathname === '/material') return '智能素材引擎'
    return '全局'
  }

  return (
    <div className="flex h-screen bg-dark-bg overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
      <FloatingAIButton pageContext={getPageContext()} />
    </div>
  )
}

