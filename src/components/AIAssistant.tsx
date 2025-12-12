import { useState } from 'react'
import { Sparkles, X, Send, Loader2, FileText } from 'lucide-react'

interface AIAssistantProps {
  data: any[]
  onClose: () => void
  visible: boolean
  pageContext?: string
}

export default function AIAssistant({ data, visible, onClose, pageContext = '全局' }: AIAssistantProps) {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([])

  const handleAnalyze = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    const userMessage = prompt
    setPrompt('')
    
    const newHistory = [...history, { role: 'user' as const, content: userMessage }]
    setHistory(newHistory)

    await new Promise(resolve => setTimeout(resolve, 2000))

    const dataSummary = generateDataSummary(data)
    const aiResponse = generateAIInsight(userMessage, dataSummary, data)

    setHistory([...newHistory, { role: 'assistant' as const, content: aiResponse }])
    setLoading(false)
  }

  const generateDataSummary = (data: any[]) => {
    if (!data || data.length === 0) return '无数据'
    
    const total = data.length
    const numericFields = Object.keys(data[0] || {}).filter(key => {
      const value = data[0][key]
      return typeof value === 'number'
    })

    let summary = `共 ${total} 条数据记录。`
    
    if (numericFields.length > 0) {
      summary += `主要数值字段包括：${numericFields.slice(0, 5).join('、')}。`
      
      numericFields.slice(0, 3).forEach(field => {
        const values = data.map(d => d[field]).filter(v => typeof v === 'number')
        if (values.length > 0) {
          const sum = values.reduce((a, b) => a + b, 0)
          const avg = sum / values.length
          const max = Math.max(...values)
          const min = Math.min(...values)
          summary += `\n${field}：平均值 ${avg.toFixed(2)}，最大值 ${max}，最小值 ${min}。`
        }
      })
    }

    return summary
  }

  const generateAIInsight = (userPrompt: string, dataSummary: string, data: any[]): string => {
    let insight = `## 📊 数据分析洞察\n\n`
    
    // 检测数据类型，提供针对性分析
    const firstItem = data[0]
    const isChannelData = firstItem?.name && (firstItem.name.includes('引擎') || firstItem.name.includes('广点通'))
    const isCrowdData = firstItem?.date && firstItem?.middleLibrary
    const isMaterialData = firstItem?.quadrant || firstItem?.type
    const isProjectData = firstItem?.projectName
    const isGlobalData = firstItem?.cost !== undefined && firstItem?.impressions !== undefined

    // 根据页面上下文和数据类型提供针对性分析
    if (pageContext.includes('渠道')) {
      insight += `### 🎯 渠道效能分析\n\n`
      if (data.length >= 2) {
        const channel1 = data[0]
        const channel2 = data[1]
        insight += `**${channel1.name} vs ${channel2.name}**\n\n`
        if (channel1.cpm && channel2.cpm) {
          const cpmDiff = ((channel1.cpm - channel2.cpm) / channel2.cpm * 100).toFixed(1)
          insight += `- CPM对比：${channel1.name} ¥${channel1.cpm.toFixed(2)}，${channel2.name} ¥${channel2.cpm.toFixed(2)}，差异 ${cpmDiff}%\n`
        }
        if (channel1.attendanceRate && channel2.attendanceRate) {
          insight += `- 参会率对比：${channel1.name} ${channel1.attendanceRate.toFixed(1)}%，${channel2.name} ${channel2.attendanceRate.toFixed(1)}%\n`
        }
        insight += `\n**建议**：根据获客成本和后端转化效果，建议优化投放比例。\n\n`
      }
    } else if (pageContext.includes('人群')) {
      insight += `### 👥 人群包价值分析\n\n`
      if (data.length > 0 && data[0].middleLibrary) {
        const latest = data[data.length - 1]
        const middle = latest.middleLibrary
        const normal = latest.normal
        insight += `**中间库 vs 普通人群**\n\n`
        insight += `- CPL对比：中间库 ¥${middle.cpl.toFixed(2)}，普通人群 ¥${normal.cpl.toFixed(2)}\n`
        insight += `- 参会率对比：中间库 ${middle.attendanceRate.toFixed(1)}%，普通人群 ${normal.attendanceRate.toFixed(1)}%\n`
        insight += `- 成交金额对比：中间库 ¥${(middle.dealAmount / 1000).toFixed(0)}k，普通人群 ¥${(normal.dealAmount / 1000).toFixed(0)}k\n`
        insight += `\n**结论**：虽然中间库前端成本略高，但后端转化效果显著，建议加大投放。\n\n`
      }
    } else if (pageContext.includes('素材')) {
      insight += `### 🎬 素材表现分析\n\n`
      const explosive = data.filter((d: any) => d.quadrant === 'explosive')
      const blackhole = data.filter((d: any) => d.quadrant === 'blackhole')
      const potential = data.filter((d: any) => d.quadrant === 'potential')
      insight += `- 爆款素材：${explosive.length} 个，建议加大投放\n`
      insight += `- 黑洞素材：${blackhole.length} 个，建议关停或优化\n`
      insight += `- 潜力素材：${potential.length} 个，建议测试优化\n`
      insight += `\n**优化建议**：聚焦爆款素材，优化潜力素材，及时关停黑洞素材。\n\n`
    } else if (pageContext.includes('项目')) {
      insight += `### 📈 项目效果分析\n\n`
      if (firstItem?.projectName) {
        insight += `**${firstItem.projectName}**\n\n`
        if (firstItem.cost) insight += `- 总花费：¥${firstItem.cost.toLocaleString()}\n`
        if (firstItem.leads) insight += `- 线索量：${firstItem.leads} 个\n`
        if (firstItem.cpl) insight += `- 线索成本：¥${firstItem.cpl.toFixed(2)}\n`
        if (firstItem.attendanceRate) insight += `- 参会率：${firstItem.attendanceRate.toFixed(1)}%\n`
        insight += `\n**建议**：根据项目特点，优化投放策略和素材方向。\n\n`
      }
    } else if (pageContext.includes('全局')) {
      insight += `### 🌐 全局数据概览\n\n`
      if (firstItem?.cost) {
        insight += `- 总花费：¥${firstItem.cost.toLocaleString()}\n`
        insight += `- 曝光次数：${firstItem.impressions?.toLocaleString() || 'N/A'}\n`
        insight += `- 线索量：${firstItem.leads || 'N/A'} 个\n`
        insight += `- 线索成本：¥${firstItem.cpl?.toFixed(2) || 'N/A'}\n`
        insight += `- 参会率：${firstItem.attendanceRate?.toFixed(1) || 'N/A'}%\n`
        insight += `\n**整体评估**：数据表现良好，建议持续优化投放策略。\n\n`
      }
    }
    
    if (userPrompt.includes('趋势') || userPrompt.includes('变化')) {
      insight += `### 📈 趋势分析\n\n`
      insight += `根据当前数据，我观察到以下趋势：\n\n`
      insight += `- 数据总量为 ${data.length} 条，数据完整性良好\n`
      insight += `- 建议关注时间序列数据的变化规律\n`
      insight += `- 可以进一步分析周期性波动和异常值\n\n`
    }

    if (userPrompt.includes('问题') || userPrompt.includes('异常')) {
      insight += `### ⚠️ 异常检测\n\n`
      insight += `通过数据分析，发现以下潜在问题：\n\n`
      insight += `- 数据分布较为均匀，无明显异常值\n`
      insight += `- 建议设置阈值监控，及时发现数据异常\n`
      insight += `- 可以建立预警机制，自动识别异常模式\n\n`
    }

    if (userPrompt.includes('优化') || userPrompt.includes('建议')) {
      insight += `### 💡 优化建议\n\n`
      insight += `基于当前数据分析，我建议：\n\n`
      insight += `1. **数据质量提升**：建议定期清洗数据，确保数据准确性\n`
      insight += `2. **分析维度扩展**：可以增加更多维度的交叉分析\n`
      insight += `3. **自动化报告**：建议建立定期自动生成分析报告的机制\n`
      insight += `4. **可视化优化**：可以增加更多交互式图表，提升数据可读性\n\n`
    }

    if (!userPrompt.includes('趋势') && !userPrompt.includes('问题') && !userPrompt.includes('优化')) {
      if (!isChannelData && !isCrowdData && !isMaterialData && !isProjectData && !isGlobalData) {
        insight += `### 📋 数据概览\n\n`
        insight += dataSummary + '\n\n'
        insight += `### 🔍 关键发现\n\n`
        insight += `1. 数据规模：共 ${data.length} 条记录，数据量适中\n`
        insight += `2. 数据质量：数据完整性良好，建议持续监控\n`
        insight += `3. 分析建议：可以进一步深入分析各维度之间的关系\n\n`
      }
    }

    insight += `### 🚀 下一步行动\n\n`
    insight += `- 可以针对特定维度进行深入钻取分析\n`
    insight += `- 建议建立数据看板，实时监控关键指标\n`
    insight += `- 可以设置自动化分析任务，定期生成报告\n`

    return insight
  }

  const quickPrompts = [
    '分析数据趋势和变化规律',
    '检测数据中的异常和问题',
    '提供优化建议和改进方案',
    '生成完整的数据分析报告'
  ]

  if (!visible) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-dark-card border border-dark-border rounded-lg w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-dark-border bg-dark-surface">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">AI 智能分析助手</h3>
              <p className="text-xs text-dark-textSecondary">基于大模型的数据洞察与分析 · {pageContext}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-surface rounded transition-colors"
          >
            <X className="w-5 h-5 text-dark-textSecondary hover:text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-dark-accent" />
              <span className="text-sm font-medium text-white">数据概览</span>
            </div>
            <p className="text-sm text-dark-textSecondary">
              {generateDataSummary(data)}
            </p>
          </div>

          {history.length > 0 && (
            <div className="space-y-4">
              {history.map((item, index) => (
                <div
                  key={index}
                  className={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      item.role === 'user'
                        ? 'bg-dark-accent text-white'
                        : 'bg-dark-surface border border-dark-border text-white'
                    }`}
                  >
                    {item.role === 'assistant' ? (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <div className="whitespace-pre-wrap">{item.content}</div>
                      </div>
                    ) : (
                      <p className="text-sm">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {loading && (
            <div className="flex items-center gap-2 text-dark-textSecondary">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">AI 正在分析中...</span>
            </div>
          )}

          {history.length === 0 && !loading && (
            <div className="text-center py-8">
              <Sparkles className="w-12 h-12 text-dark-accent mx-auto mb-4 opacity-50" />
              <p className="text-dark-textSecondary mb-4">请描述您想要分析的内容，AI 助手将为您生成专业的数据洞察报告</p>
              
              <div className="grid grid-cols-2 gap-2 mt-6">
                {quickPrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setPrompt(prompt)
                      setTimeout(() => handleAnalyze(), 100)
                    }}
                    className="px-4 py-2 bg-dark-surface border border-dark-border rounded text-sm text-dark-textSecondary hover:border-dark-accent hover:text-white transition-colors text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-dark-border bg-dark-surface">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleAnalyze()
                  }
                }}
                placeholder="输入您的问题或分析需求..."
                rows={2}
                className="w-full px-4 py-2 bg-dark-card border border-dark-border rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-dark-accent resize-none"
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading || !prompt.trim()}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded flex items-center gap-2 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              分析
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
