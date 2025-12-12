import { useState, useMemo } from 'react'
import { materialData, videoMetrics } from '../data/mockData'
import MaterialQuadrant from '../components/MaterialQuadrant'
import VideoMetricsList from '../components/VideoMetricsList'
import AIAssistant from '../components/AIAssistant'
import { MaterialData } from '../data/mockData'
import { Film, Image as ImageIcon, DollarSign, Eye, MousePointerClick, Users, Target, Sparkles } from 'lucide-react'

export default function MaterialEngine() {
  const [materialType, setMaterialType] = useState<'all' | 'video' | 'image'>('all')
  const [aiVisible, setAIVisible] = useState(false)

  // 根据类型筛选素材
  const filteredMaterials = useMemo(() => {
    if (materialType === 'all') return materialData
    return materialData.filter(m => m.type === materialType)
  }, [materialType])

  const videoMaterials = filteredMaterials.filter(m => m.type === 'video')
  const imageMaterials = filteredMaterials.filter(m => m.type === 'image')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">智能素材引擎</h1>
        <p className="text-sm text-dark-textSecondary mb-4">
          智能分析素材表现，优化投放策略
        </p>

        {/* 素材形式筛选 */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setMaterialType('all')}
            className={`px-4 py-2 rounded text-sm transition-colors flex items-center gap-2 ${
              materialType === 'all'
                ? 'bg-dark-accent text-white'
                : 'bg-dark-card border border-dark-border text-dark-textSecondary hover:text-white'
            }`}
          >
            <Film className="w-4 h-4" />
            全部素材
          </button>
          <button
            onClick={() => setMaterialType('video')}
            className={`px-4 py-2 rounded text-sm transition-colors flex items-center gap-2 ${
              materialType === 'video'
                ? 'bg-dark-accent text-white'
                : 'bg-dark-card border border-dark-border text-dark-textSecondary hover:text-white'
            }`}
          >
            <Film className="w-4 h-4" />
            视频素材 ({videoMaterials.length})
          </button>
          <button
            onClick={() => setMaterialType('image')}
            className={`px-4 py-2 rounded text-sm transition-colors flex items-center gap-2 ${
              materialType === 'image'
                ? 'bg-dark-accent text-white'
                : 'bg-dark-card border border-dark-border text-dark-textSecondary hover:text-white'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            图片素材 ({imageMaterials.length})
          </button>
        </div>
      </div>

      {/* 视频素材详细指标 */}
      {materialType === 'all' || materialType === 'video' ? (
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">视频素材详细指标</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left p-3 text-xs font-medium text-dark-textSecondary">素材名称</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">消耗</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">展示数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">平均千次展现费用(元)</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">点击数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">点击率</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">平均点击单价(元)</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">转化数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">平均转化成本</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">转化率</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">播放量</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">3秒播放数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">25%进度播放</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">50%进度播放</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">75%进度播放</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">99%进度播放</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">平均单次播放时长(秒)</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">完播率</th>
                </tr>
              </thead>
              <tbody>
                {videoMaterials.map((material) => (
                  <tr key={material.id} className="border-b border-dark-border/50 hover:bg-dark-surface/50">
                    <td className="p-3 text-sm text-white font-medium">{material.name}</td>
                    <td className="text-right p-3 text-sm text-white">¥{material.cost.toLocaleString()}</td>
                    <td className="text-right p-3 text-sm text-white">{material.impressions?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.cpm ? `¥${material.cpm.toFixed(2)}` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.clicks?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.ctr ? `${material.ctr.toFixed(2)}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.cpc ? `¥${material.cpc.toFixed(2)}` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.conversions || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.conversionCost ? `¥${material.conversionCost.toFixed(2)}` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.conversionRate ? `${material.conversionRate.toFixed(2)}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.playCount?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.play3sCount?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.play25Rate ? `${material.play25Rate}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.play50Rate ? `${material.play50Rate}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.play75Rate ? `${material.play75Rate}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.play99Rate ? `${material.play99Rate}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.avgPlayDuration ? `${material.avgPlayDuration}秒` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.completeRate ? `${material.completeRate}%` : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* 图片素材详细指标 */}
      {materialType === 'all' || materialType === 'image' ? (
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">图片素材详细指标</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left p-3 text-xs font-medium text-dark-textSecondary">素材名称</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">消耗</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">曝光次数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">千次展现均价</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">点击次数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">点击率</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">曝光人数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">点击人数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">表单预约率</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">表单预约人数</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">表单预约成本（人数）</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">目标转化量</th>
                  <th className="text-right p-3 text-xs font-medium text-dark-textSecondary">目标转化成本</th>
                </tr>
              </thead>
              <tbody>
                {imageMaterials.map((material) => (
                  <tr key={material.id} className="border-b border-dark-border/50 hover:bg-dark-surface/50">
                    <td className="p-3 text-sm text-white font-medium">{material.name}</td>
                    <td className="text-right p-3 text-sm text-white">¥{material.cost.toLocaleString()}</td>
                    <td className="text-right p-3 text-sm text-white">{material.impressions?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.cpm ? `¥${material.cpm.toFixed(2)}` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.clicks?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.ctr ? `${material.ctr.toFixed(2)}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.impressionUsers?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.clickUsers?.toLocaleString() || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.formBookingRate ? `${material.formBookingRate.toFixed(2)}%` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.formBookingCount || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.formBookingCost ? `¥${material.formBookingCost.toFixed(2)}` : '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.targetConversions || '-'}</td>
                    <td className="text-right p-3 text-sm text-white">{material.targetConversionCost ? `¥${material.targetConversionCost.toFixed(2)}` : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* 素材象限分布图 */}
      <MaterialQuadrant data={filteredMaterials} />

      {/* 视频深度指标分析 */}
      {materialType === 'all' || materialType === 'video' ? (
        <VideoMetricsList data={videoMetrics} />
      ) : null}

      {/* AI分析入口 */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="text-sm font-medium text-white">AI 素材分析</h3>
              <p className="text-xs text-dark-textSecondary">
                获取 {materialType === 'all' ? '全部' : materialType === 'video' ? '视频' : '图片'}素材的智能洞察与优化建议
              </p>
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

      <AIAssistant
        visible={aiVisible}
        onClose={() => setAIVisible(false)}
        data={filteredMaterials}
      />
    </div>
  )
}

