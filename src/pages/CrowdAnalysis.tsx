import { useState } from 'react'
import { crowdData } from '../data/mockData'
import CrowdROIAnalysis from '../components/CrowdROIAnalysis'
import AIAssistant from '../components/AIAssistant'
import { Sparkles } from 'lucide-react'

export default function CrowdAnalysis() {
  const [aiVisible, setAIVisible] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">人群包分析</h1>
        <p className="text-sm text-dark-textSecondary">
          验证不同人群包的投放价值和ROI表现
        </p>
      </div>

      {/* AI分析入口 */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="text-sm font-medium text-white">AI 人群包分析</h3>
              <p className="text-xs text-dark-textSecondary">获取人群包ROI的智能洞察与优化建议</p>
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

      <CrowdROIAnalysis data={crowdData} />

      <AIAssistant
        visible={aiVisible}
        onClose={() => setAIVisible(false)}
        data={crowdData}
      />
    </div>
  )
}

