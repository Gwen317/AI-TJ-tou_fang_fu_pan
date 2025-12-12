import { useState } from 'react'
import { Sparkles, X } from 'lucide-react'
import AIAssistant from './AIAssistant'

interface FloatingAIButtonProps {
  data?: any[]
  pageContext?: string
}

export default function FloatingAIButton({ data = [], pageContext = '全局' }: FloatingAIButtonProps) {
  const [aiVisible, setAIVisible] = useState(false)

  return (
    <>
      <button
        onClick={() => setAIVisible(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center z-40 group"
        title="AI 智能分析"
      >
        <Sparkles className="w-6 h-6 text-white group-hover:animate-pulse" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
      </button>

      <AIAssistant
        visible={aiVisible}
        onClose={() => setAIVisible(false)}
        data={data.length > 0 ? data : []}
        pageContext={pageContext}
      />
    </>
  )
}

