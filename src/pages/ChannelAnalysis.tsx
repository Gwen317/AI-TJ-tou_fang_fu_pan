import { useState } from 'react'
import { channelData } from '../data/mockData'
import ChannelComparison from '../components/ChannelComparison'
import AIAssistant from '../components/AIAssistant'
import { Sparkles } from 'lucide-react'

export default function ChannelAnalysis() {
  const [aiVisible, setAIVisible] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">渠道分析</h1>
        <p className="text-sm text-dark-textSecondary">
          对比分析不同投放渠道的效能表现
        </p>
      </div>

      {/* AI分析入口 */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="text-sm font-medium text-white">AI 渠道分析</h3>
              <p className="text-xs text-dark-textSecondary">获取渠道对比的智能洞察与优化建议</p>
            </div>
          </div>
          <button
            onClick={() => setAIVisible(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all text-sm flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            开始分析
          </button>
        </div>
      </div>

      <ChannelComparison data={channelData} />

      <AIAssistant
        visible={aiVisible}
        onClose={() => setAIVisible(false)}
        data={channelData}
      />
    </div>
  )
}

