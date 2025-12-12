import { useState } from 'react'
import { kpiData, materialData, videoMetrics, channelData, crowdData, globalOverviewData } from '../data/mockData'
import KPICard from '../components/KPICard'
import MaterialQuadrant from '../components/MaterialQuadrant'
import VideoMetricsList from '../components/VideoMetricsList'
import ChannelComparison from '../components/ChannelComparison'
import CrowdROIAnalysis from '../components/CrowdROIAnalysis'
import AIAssistant from '../components/AIAssistant'
import { DollarSign, Eye, MousePointerClick, Users, Target, TrendingUp, TrendingDown, Sparkles, Brain, Lightbulb, TrendingDown as TrendingDownIcon } from 'lucide-react'

export default function Dashboard() {
  const [aiVisible, setAIVisible] = useState(false)

  // 准备Dashboard的数据用于AI分析
  const dashboardData = {
    kpiData,
    globalOverviewData,
    materialData,
    videoMetrics,
    channelData,
    crowdData
  }

  return (
    <div className="space-y-6">
      {/* 第一屏：大盘核心水位 */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-4">全局指挥舱（科技营销）</h1>
        <p className="text-sm text-dark-textSecondary mb-6">
          一屏掌控大盘水位，实时监控关键指标变化
        </p>
        
        {/* 核心指标卡片 - 显示所有11个指标 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-6">
          {kpiData.map((kpi, index) => (
            <KPICard key={index} data={kpi} />
          ))}
        </div>

        {/* 详细指标展示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">基础指标</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">花费</span>
                <span className="text-white font-medium">¥{globalOverviewData.cost.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">曝光次数</span>
                <span className="text-white font-medium">{globalOverviewData.impressions.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">千次曝光成本(CPM)</span>
                <span className="text-white font-medium">¥{globalOverviewData.cpm.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">点击次数</span>
                <span className="text-white font-medium">{globalOverviewData.clicks.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">点击率(CTR)</span>
                <span className="text-white font-medium">{globalOverviewData.ctr.toFixed(2)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">线索指标</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">线索量</span>
                <span className="text-white font-medium">{globalOverviewData.leads} 个</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">线索成本(CPL)</span>
                <span className="text-white font-medium">¥{globalOverviewData.cpl.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">分配线索</span>
                <span className="text-white font-medium">{globalOverviewData.allocatedLeads} 个</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">分配率</span>
                <span className="text-white font-medium">{globalOverviewData.allocationRate.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-dark-textSecondary mb-3">参会指标</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">参会人次</span>
                <span className="text-white font-medium">{globalOverviewData.attendanceCount} 人</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-textSecondary">参会率</span>
                <span className="text-white font-medium">{globalOverviewData.attendanceRate.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 第二屏：智能素材复盘引擎 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MaterialQuadrant data={materialData} />
        <VideoMetricsList data={videoMetrics} />
      </div>

      {/* 第三屏：多维归因钻取 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChannelComparison data={channelData} />
        <CrowdROIAnalysis data={crowdData} />
      </div>

      {/* AI智能洞察卡片 */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">AI 智能洞察</h2>
              <p className="text-sm text-dark-textSecondary">基于大模型的数据分析与智能建议</p>
            </div>
          </div>
          <button
            onClick={() => setAIVisible(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2"
          >
            <Brain className="w-4 h-4" />
            开始分析
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-dark-card/50 border border-dark-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-medium text-white">关键发现</span>
            </div>
            <p className="text-xs text-dark-textSecondary leading-relaxed">
              总花费 ¥{globalOverviewData.cost.toLocaleString()}，线索成本 ¥{globalOverviewData.cpl.toFixed(2)}，
              参会率 {globalOverviewData.attendanceRate.toFixed(1)}%，整体表现良好
            </p>
          </div>

          <div className="bg-dark-card/50 border border-dark-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-sm font-medium text-white">趋势分析</span>
            </div>
            <p className="text-xs text-dark-textSecondary leading-relaxed">
              曝光量 {globalOverviewData.impressions.toLocaleString()}，点击率 {globalOverviewData.ctr.toFixed(2)}%，
              建议关注转化漏斗优化
            </p>
          </div>

          <div className="bg-dark-card/50 border border-dark-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-medium text-white">优化建议</span>
            </div>
            <p className="text-xs text-dark-textSecondary leading-relaxed">
              分配率 {globalOverviewData.allocationRate.toFixed(1)}%，参会人次 {globalOverviewData.attendanceCount}，
              建议提升线索质量
            </p>
          </div>
        </div>
      </div>

      <AIAssistant
        visible={aiVisible}
        onClose={() => setAIVisible(false)}
        data={[dashboardData]}
      />
    </div>
  )
}

