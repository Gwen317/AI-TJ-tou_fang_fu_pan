import { useState } from 'react'
import { projectAnalysisData, materialData, videoMetrics } from '../data/mockData'
import MaterialQuadrant from '../components/MaterialQuadrant'
import VideoMetricsList from '../components/VideoMetricsList'
import AIAssistant from '../components/AIAssistant'
import { DollarSign, Eye, MousePointerClick, Users, Target, TrendingUp, Sparkles } from 'lucide-react'

export default function ProjectAnalysis() {
  const [selectedProject, setSelectedProject] = useState<'科技营销获客' | '思想领导力涨粉' | '老板云'>('科技营销获客')
  const [aiVisible, setAIVisible] = useState(false)
  const currentData = projectAnalysisData[selectedProject]

  const renderProjectMetrics = () => {
    if (selectedProject === '科技营销获客') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">基础指标</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">花费</span>
                <span className="text-white font-medium">¥{currentData.cost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">曝光次数</span>
                <span className="text-white font-medium">{currentData.impressions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">千次展现均价</span>
                <span className="text-white font-medium">¥{currentData.cpm.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击次数</span>
                <span className="text-white font-medium">{currentData.clicks.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击率</span>
                <span className="text-white font-medium">{currentData.ctr.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">曝光人数</span>
                <span className="text-white font-medium">{currentData.impressionUsers?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击人数</span>
                <span className="text-white font-medium">{currentData.clickUsers?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">表单预约指标</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">表单预约率</span>
                <span className="text-white font-medium">{currentData.formBookingRate?.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">表单预约人数</span>
                <span className="text-white font-medium">{currentData.formBookingCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">表单预约成本（人数）</span>
                <span className="text-white font-medium">¥{currentData.formBookingCost?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">目标转化量</span>
                <span className="text-white font-medium">{currentData.targetConversions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">目标转化成本</span>
                <span className="text-white font-medium">¥{currentData.targetConversionCost?.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">线索与参会指标</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">线索量</span>
                <span className="text-white font-medium">{currentData.leads}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">线索成本</span>
                <span className="text-white font-medium">¥{currentData.cpl?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">分配线索</span>
                <span className="text-white font-medium">{currentData.allocatedLeads}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">分配率</span>
                <span className="text-white font-medium">{currentData.allocationRate?.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">参会人次</span>
                <span className="text-white font-medium">{currentData.attendanceCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">参会率</span>
                <span className="text-white font-medium">{currentData.attendanceRate?.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      )
    } else if (selectedProject === '思想领导力涨粉') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">基础指标</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">花费</span>
                <span className="text-white font-medium">¥{currentData.cost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">曝光次数</span>
                <span className="text-white font-medium">{currentData.impressions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">千次展现均价</span>
                <span className="text-white font-medium">¥{currentData.cpm.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击次数</span>
                <span className="text-white font-medium">{currentData.clicks.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击率</span>
                <span className="text-white font-medium">{currentData.ctr.toFixed(2)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">转化指标</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">转化数</span>
                <span className="text-white font-medium">{currentData.conversions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">转化成本</span>
                <span className="text-white font-medium">¥{currentData.conversionCost?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )
    } else if (selectedProject === '老板云') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">基础指标</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">花费</span>
                <span className="text-white font-medium">¥{currentData.cost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">曝光次数</span>
                <span className="text-white font-medium">{currentData.impressions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">千次展现均价</span>
                <span className="text-white font-medium">¥{currentData.cpm.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击次数</span>
                <span className="text-white font-medium">{currentData.clicks.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击率</span>
                <span className="text-white font-medium">{currentData.ctr.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">曝光人数</span>
                <span className="text-white font-medium">{currentData.impressionUsers?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">点击人数</span>
                <span className="text-white font-medium">{currentData.clickUsers?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">目标转化指标</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">目标转化量</span>
                <span className="text-white font-medium">{currentData.targetConversions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">目标转化成本</span>
                <span className="text-white font-medium">¥{currentData.targetConversionCost?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">项目分析</h1>
        <p className="text-sm text-dark-textSecondary mb-4">
          深度分析各项目的投放效果和素材表现
        </p>

        {/* 项目选择器 */}
        <div className="flex gap-2 mb-6">
          {(['科技营销获客', '思想领导力涨粉', '老板云'] as const).map((project) => (
            <button
              key={project}
              onClick={() => setSelectedProject(project)}
              className={`px-4 py-2 rounded text-sm transition-colors ${
                selectedProject === project
                  ? 'bg-dark-accent text-white'
                  : 'bg-dark-card border border-dark-border text-dark-textSecondary hover:text-white'
              }`}
            >
              {project}
            </button>
          ))}
        </div>

        {/* 项目详细指标 */}
        {renderProjectMetrics()}
      </div>

      {/* AI分析入口 */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="text-sm font-medium text-white">AI 项目分析</h3>
              <p className="text-xs text-dark-textSecondary">获取 {selectedProject} 的智能洞察与优化建议</p>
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

      {/* 素材象限分布图 */}
      <MaterialQuadrant data={materialData} />

      {/* 视频深度指标分析 */}
      <VideoMetricsList data={videoMetrics} />

      <AIAssistant
        visible={aiVisible}
        onClose={() => setAIVisible(false)}
        data={[currentData, materialData, videoMetrics]}
      />
    </div>
  )
}

