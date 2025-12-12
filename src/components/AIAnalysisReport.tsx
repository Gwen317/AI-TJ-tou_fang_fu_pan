import { useState, useEffect, useRef } from 'react'
import { ReplayAnalysisRecord } from '../data/mockData'
import { 
  TrendingUp, TrendingDown, DollarSign, Users, Target, BarChart3, 
  PieChart, Activity, Zap, AlertTriangle, CheckCircle, Download,
  Loader2, RefreshCw, ArrowLeft
} from 'lucide-react'

interface AIAnalysisReportProps {
  data: ReplayAnalysisRecord[]
  onBack: () => void
}

export default function AIAnalysisReport({ data, onBack }: AIAnalysisReportProps) {
  const [loading, setLoading] = useState(true)
  const [analysisData, setAnalysisData] = useState<any>(null)
  const reportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    performAnalysis()
  }, [])

  const performAnalysis = async () => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    const analysis = generateComprehensiveAnalysis()
    setAnalysisData(analysis)
    setLoading(false)
  }

  const generateComprehensiveAnalysis = () => {
    const overview = {
      totalCost: data.reduce((sum, item) => sum + item.cost, 0),
      totalImpressions: data.reduce((sum, item) => sum + item.impressions, 0),
      totalClicks: data.reduce((sum, item) => sum + item.clicks, 0),
      totalLeads: data.reduce((sum, item) => sum + item.leads, 0),
      avgCpl: data.reduce((sum, item) => sum + item.cpl, 0) / data.length,
      avgRoi: data.reduce((sum, item) => sum + item.roi, 0) / data.length,
      avgCtr: data.reduce((sum, item) => sum + item.ctr, 0) / data.length,
      avgAttendanceRate: data.reduce((sum, item) => sum + item.attendanceRate, 0) / data.length
    }

    const channelAnalysis = analyzeByChannel(data)
    const projectAnalysis = analyzeByProject(data)
    const trendAnalysis = analyzeTrend(data)
    const roiAnalysis = analyzeROI(data)
    const issues = diagnoseIssues(data, overview)
    const recommendations = generateRecommendations(channelAnalysis, projectAnalysis, issues)

    return { overview, channelAnalysis, projectAnalysis, trendAnalysis, roiAnalysis, issues, recommendations, generatedAt: new Date().toLocaleString('zh-CN') }
  }

  const analyzeByChannel = (data: ReplayAnalysisRecord[]) => {
    const channels: Record<string, any> = {}
    data.forEach(item => {
      if (!channels[item.channel]) {
        channels[item.channel] = { cost: 0, leads: 0, impressions: 0, clicks: 0, count: 0, roiSum: 0 }
      }
      channels[item.channel].cost += item.cost
      channels[item.channel].leads += item.leads
      channels[item.channel].impressions += item.impressions
      channels[item.channel].clicks += item.clicks
      channels[item.channel].roiSum += item.roi
      channels[item.channel].count++
    })
    
    return Object.entries(channels).map(([name, stats]: [string, any]) => ({
      name, cost: stats.cost, leads: stats.leads,
      cpl: stats.cost / stats.leads,
      avgRoi: stats.roiSum / stats.count,
      efficiency: stats.leads / stats.cost * 1000
    })).sort((a, b) => b.avgRoi - a.avgRoi)
  }

  const analyzeByProject = (data: ReplayAnalysisRecord[]) => {
    const projects: Record<string, any> = {}
    data.forEach(item => {
      if (!projects[item.projectName]) {
        projects[item.projectName] = { cost: 0, leads: 0, roiSum: 0, attendanceSum: 0, count: 0 }
      }
      projects[item.projectName].cost += item.cost
      projects[item.projectName].leads += item.leads
      projects[item.projectName].roiSum += item.roi
      projects[item.projectName].attendanceSum += item.attendanceRate
      projects[item.projectName].count++
    })
    
    return Object.entries(projects).map(([name, stats]: [string, any]) => ({
      name, cost: stats.cost, leads: stats.leads,
      cpl: stats.cost / stats.leads,
      avgRoi: stats.roiSum / stats.count,
      avgAttendance: stats.attendanceSum / stats.count
    })).sort((a, b) => b.avgRoi - a.avgRoi)
  }

  const analyzeTrend = (data: ReplayAnalysisRecord[]) => {
    const dailyData: Record<string, any> = {}
    data.forEach(item => {
      if (!dailyData[item.date]) {
        dailyData[item.date] = { cost: 0, leads: 0, roiSum: 0, count: 0 }
      }
      dailyData[item.date].cost += item.cost
      dailyData[item.date].leads += item.leads
      dailyData[item.date].roiSum += item.roi
      dailyData[item.date].count++
    })
    
    const sortedDates = Object.keys(dailyData).sort()
    const trend = sortedDates.map(date => ({
      date, cost: dailyData[date].cost, leads: dailyData[date].leads,
      avgRoi: dailyData[date].roiSum / dailyData[date].count
    }))
    
    if (trend.length >= 2) {
      const firstHalf = trend.slice(0, Math.floor(trend.length / 2))
      const secondHalf = trend.slice(Math.floor(trend.length / 2))
      const firstAvgRoi = firstHalf.reduce((s, d) => s + d.avgRoi, 0) / firstHalf.length
      const secondAvgRoi = secondHalf.reduce((s, d) => s + d.avgRoi, 0) / secondHalf.length
      return {
        data: trend,
        direction: secondAvgRoi > firstAvgRoi ? 'improving' : secondAvgRoi < firstAvgRoi ? 'declining' : 'stable',
        change: ((secondAvgRoi - firstAvgRoi) / firstAvgRoi * 100).toFixed(1)
      }
    }
    return { data: trend, direction: 'stable', change: '0' }
  }

  const analyzeROI = (data: ReplayAnalysisRecord[]) => {
    const highRoi = data.filter(d => d.roi >= 3)
    const mediumRoi = data.filter(d => d.roi >= 2 && d.roi < 3)
    const lowRoi = data.filter(d => d.roi < 2)
    
    return {
      high: { count: highRoi.length, percentage: (highRoi.length / data.length * 100).toFixed(1) },
      medium: { count: mediumRoi.length, percentage: (mediumRoi.length / data.length * 100).toFixed(1) },
      low: { count: lowRoi.length, percentage: (lowRoi.length / data.length * 100).toFixed(1) },
      best: data.reduce((best, curr) => curr.roi > best.roi ? curr : best, data[0]),
      worst: data.reduce((worst, curr) => curr.roi < worst.roi ? curr : worst, data[0])
    }
  }

  const diagnoseIssues = (data: ReplayAnalysisRecord[], overview: any) => {
    const issues: Array<{ level: 'warning' | 'danger' | 'info'; title: string; description: string }> = []
    
    if (overview.avgCpl > 340) {
      issues.push({ level: 'warning', title: '线索成本偏高', description: `当前平均线索成本 ¥${overview.avgCpl.toFixed(2)}，高于行业基准 ¥340，建议优化投放策略` })
    }
    if (overview.avgAttendanceRate < 45) {
      issues.push({ level: 'warning', title: '参会率有待提升', description: `当前平均参会率 ${overview.avgAttendanceRate.toFixed(1)}%，建议优化线索质量和跟进流程` })
    }
    const lowRoiRecords = data.filter(d => d.roi < 2.5)
    if (lowRoiRecords.length > data.length * 0.3) {
      issues.push({ level: 'danger', title: 'ROI表现不佳', description: `${(lowRoiRecords.length / data.length * 100).toFixed(0)}% 的投放记录ROI低于2.5，需要重点关注` })
    }
    if (issues.length === 0) {
      issues.push({ level: 'info', title: '整体表现良好', description: '当前投放数据各项指标均在正常范围内，建议持续优化' })
    }
    return issues
  }

  const generateRecommendations = (channelAnalysis: any[], projectAnalysis: any[], issues: any[]) => {
    const recommendations: string[] = []
    const bestChannel = channelAnalysis[0]
    const worstChannel = channelAnalysis[channelAnalysis.length - 1]
    
    if (bestChannel && worstChannel && bestChannel.name !== worstChannel.name) {
      recommendations.push(`建议增加「${bestChannel.name}」渠道预算，其ROI表现最优（${bestChannel.avgRoi.toFixed(2)}）`)
      if (worstChannel.avgRoi < 2.5) {
        recommendations.push(`考虑优化或减少「${worstChannel.name}」渠道投放，当前ROI仅为 ${worstChannel.avgRoi.toFixed(2)}`)
      }
    }
    if (projectAnalysis[0]) {
      recommendations.push(`「${projectAnalysis[0].name}」项目表现最佳，建议作为重点投放方向`)
    }
    if (issues.some(i => i.title.includes('线索成本'))) {
      recommendations.push('优化落地页转化率，提升素材吸引力，降低无效点击')
    }
    if (issues.some(i => i.title.includes('参会率'))) {
      recommendations.push('加强线索筛选机制，优化邀约话术，提升线索质量')
    }
    recommendations.push('建议定期进行A/B测试，持续优化投放素材和定向策略')
    return recommendations
  }


  const handleDownloadPDF = () => {
    if (!analysisData) return
    const { overview, channelAnalysis, projectAnalysis, trendAnalysis, roiAnalysis, issues, recommendations } = analysisData
    
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>投放复盘AI分析报告</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; padding: 40px; color: #1a1a2e; background: #fff; line-height: 1.8; font-size: 14px; }
    .header { text-align: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 3px solid #4f46e5; }
    .header h1 { font-size: 28px; color: #1a1a2e; margin-bottom: 8px; }
    .header p { color: #666; font-size: 14px; }
    .section { margin-bottom: 32px; page-break-inside: avoid; }
    .section-title { font-size: 18px; font-weight: 600; color: #1a1a2e; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 8px; }
    .section-title::before { content: ""; display: inline-block; width: 4px; height: 20px; background: #4f46e5; border-radius: 2px; }
    .metrics-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 16px; }
    .metric-card { background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); padding: 20px; border-radius: 12px; text-align: center; border: 1px solid #e2e8f0; }
    .metric-value { font-size: 28px; font-weight: 700; color: #1a1a2e; }
    .metric-label { font-size: 13px; color: #64748b; margin-top: 4px; }
    .metric-value.green { color: #22c55e; }
    .metric-value.blue { color: #3b82f6; }
    .metric-value.yellow { color: #eab308; }
    .metric-value.purple { color: #a855f7; }
    .sub-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
    .sub-metric { background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0; }
    .sub-metric-label { font-size: 12px; color: #64748b; }
    .sub-metric-value { font-size: 18px; font-weight: 600; color: #1a1a2e; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { padding: 12px 16px; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 13px; }
    th { background: #f8fafc; font-weight: 600; color: #475569; }
    td { color: #1a1a2e; }
    .tag { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .tag-green { background: #dcfce7; color: #16a34a; }
    .tag-yellow { background: #fef9c3; color: #ca8a04; }
    .tag-red { background: #fee2e2; color: #dc2626; }
    .projects-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .project-card { background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; }
    .project-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #e2e8f0; }
    .project-name { font-weight: 600; color: #1a1a2e; }
    .project-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; }
    .project-label { color: #64748b; }
    .project-value { color: #1a1a2e; font-weight: 500; }
    .roi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 16px; }
    .roi-card { padding: 24px; border-radius: 12px; text-align: center; }
    .roi-card.high { background: #dcfce7; border: 2px solid #22c55e; }
    .roi-card.medium { background: #fef9c3; border: 2px solid #eab308; }
    .roi-card.low { background: #fee2e2; border: 2px solid #ef4444; }
    .roi-count { font-size: 36px; font-weight: 700; }
    .roi-card.high .roi-count { color: #16a34a; }
    .roi-card.medium .roi-count { color: #ca8a04; }
    .roi-card.low .roi-count { color: #dc2626; }
    .roi-label { font-size: 14px; margin-top: 4px; }
    .roi-card.high .roi-label { color: #16a34a; }
    .roi-card.medium .roi-label { color: #ca8a04; }
    .roi-card.low .roi-label { color: #dc2626; }
    .roi-percent { font-size: 12px; color: #64748b; margin-top: 8px; }
    .trend-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-top: 16px; }
    .trend-card { background: #f8fafc; padding: 16px; border-radius: 8px; text-align: center; border: 1px solid #e2e8f0; }
    .trend-date { font-size: 12px; color: #64748b; }
    .trend-cost { font-size: 16px; font-weight: 600; color: #1a1a2e; margin-top: 4px; }
    .trend-leads { font-size: 12px; color: #64748b; margin-top: 2px; }
    .trend-roi { font-size: 14px; font-weight: 600; margin-top: 4px; }
    .trend-roi.good { color: #22c55e; }
    .trend-roi.normal { color: #eab308; }
    .issue { padding: 16px; border-radius: 8px; margin-bottom: 12px; border-left: 4px solid; }
    .issue.warning { background: #fffbeb; border-color: #f59e0b; }
    .issue.danger { background: #fef2f2; border-color: #ef4444; }
    .issue.info { background: #eff6ff; border-color: #3b82f6; }
    .issue-title { font-weight: 600; margin-bottom: 4px; }
    .issue.warning .issue-title { color: #d97706; }
    .issue.danger .issue-title { color: #dc2626; }
    .issue.info .issue-title { color: #2563eb; }
    .issue-desc { font-size: 13px; color: #64748b; }
    .recommendation { display: flex; gap: 12px; padding: 16px; background: #f0fdf4; border-left: 4px solid #22c55e; border-radius: 0 8px 8px 0; margin-bottom: 10px; }
    .rec-num { width: 24px; height: 24px; background: #dcfce7; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: #16a34a; flex-shrink: 0; }
    .rec-text { font-size: 14px; color: #1a1a2e; line-height: 1.6; }
    .method-list { background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; }
    .method-list p { margin-bottom: 12px; color: #475569; }
    .method-list ul { margin-left: 20px; }
    .method-list li { margin-bottom: 8px; color: #64748b; }
    .method-list li strong { color: #1a1a2e; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; font-size: 12px; color: #94a3b8; }
    @media print { body { padding: 20px; } .section { page-break-inside: avoid; } }
  </style>
</head>
<body>
  <div class="header">
    <h1>📊 投放复盘AI分析报告</h1>
    <p>生成时间：${analysisData.generatedAt} · 分析数据量：${data.length} 条</p>
  </div>

  <div class="section">
    <h2 class="section-title">一、整体数据概览</h2>
    <div class="metrics-grid">
      <div class="metric-card">
        <div class="metric-value green">¥${overview.totalCost.toLocaleString()}</div>
        <div class="metric-label">总消耗</div>
      </div>
      <div class="metric-card">
        <div class="metric-value blue">${overview.totalLeads}</div>
        <div class="metric-label">总线索量</div>
      </div>
      <div class="metric-card">
        <div class="metric-value yellow">¥${overview.avgCpl.toFixed(2)}</div>
        <div class="metric-label">平均线索成本</div>
      </div>
      <div class="metric-card">
        <div class="metric-value purple">${overview.avgRoi.toFixed(2)}</div>
        <div class="metric-label">平均ROI</div>
      </div>
    </div>
    <div class="sub-metrics">
      <div class="sub-metric"><div class="sub-metric-label">总曝光量</div><div class="sub-metric-value">${overview.totalImpressions.toLocaleString()}</div></div>
      <div class="sub-metric"><div class="sub-metric-label">总点击量</div><div class="sub-metric-value">${overview.totalClicks.toLocaleString()}</div></div>
      <div class="sub-metric"><div class="sub-metric-label">平均点击率</div><div class="sub-metric-value">${overview.avgCtr.toFixed(2)}%</div></div>
      <div class="sub-metric"><div class="sub-metric-label">平均参会率</div><div class="sub-metric-value">${overview.avgAttendanceRate.toFixed(1)}%</div></div>
    </div>
  </div>

  <div class="section">
    <h2 class="section-title">二、渠道效能分析</h2>
    <table>
      <thead>
        <tr><th>渠道名称</th><th>消耗金额</th><th>线索量</th><th>线索成本</th><th>平均ROI</th><th>效能评级</th></tr>
      </thead>
      <tbody>
        ${channelAnalysis.map((ch: any, i: number) => `
          <tr>
            <td><strong>${ch.name}</strong></td>
            <td>¥${ch.cost.toLocaleString()}</td>
            <td>${ch.leads}</td>
            <td>¥${ch.cpl.toFixed(2)}</td>
            <td style="color: ${ch.avgRoi >= 3 ? '#22c55e' : ch.avgRoi >= 2.5 ? '#eab308' : '#ef4444'}">${ch.avgRoi.toFixed(2)}</td>
            <td><span class="tag ${i === 0 ? 'tag-green' : i === channelAnalysis.length - 1 ? 'tag-red' : 'tag-yellow'}">${i === 0 ? '优秀' : i === channelAnalysis.length - 1 ? '待优化' : '良好'}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>

  <div class="section">
    <h2 class="section-title">三、项目效果分析</h2>
    <div class="projects-grid">
      ${projectAnalysis.map((p: any, i: number) => `
        <div class="project-card">
          <div class="project-header">
            <span class="project-name">${p.name}</span>
            <span class="tag ${i === 0 ? 'tag-green' : 'tag-yellow'}">${i === 0 ? '最佳' : '#' + (i + 1)}</span>
          </div>
          <div class="project-row"><span class="project-label">消耗金额</span><span class="project-value">¥${p.cost.toLocaleString()}</span></div>
          <div class="project-row"><span class="project-label">线索量</span><span class="project-value">${p.leads}</span></div>
          <div class="project-row"><span class="project-label">线索成本</span><span class="project-value">¥${p.cpl.toFixed(2)}</span></div>
          <div class="project-row"><span class="project-label">平均ROI</span><span class="project-value" style="color: ${p.avgRoi >= 3 ? '#22c55e' : '#eab308'}">${p.avgRoi.toFixed(2)}</span></div>
          <div class="project-row"><span class="project-label">参会率</span><span class="project-value">${p.avgAttendance.toFixed(1)}%</span></div>
        </div>
      `).join('')}
    </div>
  </div>

  <div class="section">
    <h2 class="section-title">四、ROI分布分析</h2>
    <div class="roi-grid">
      <div class="roi-card high"><div class="roi-count">${roiAnalysis.high.count}</div><div class="roi-label">高ROI (≥3.0)</div><div class="roi-percent">占比 ${roiAnalysis.high.percentage}%</div></div>
      <div class="roi-card medium"><div class="roi-count">${roiAnalysis.medium.count}</div><div class="roi-label">中ROI (2.0-3.0)</div><div class="roi-percent">占比 ${roiAnalysis.medium.percentage}%</div></div>
      <div class="roi-card low"><div class="roi-count">${roiAnalysis.low.count}</div><div class="roi-label">低ROI (&lt;2.0)</div><div class="roi-percent">占比 ${roiAnalysis.low.percentage}%</div></div>
    </div>
  </div>

  <div class="section">
    <h2 class="section-title">五、趋势分析</h2>
    <p style="margin-bottom: 12px; color: ${trendAnalysis.direction === 'improving' ? '#22c55e' : trendAnalysis.direction === 'declining' ? '#ef4444' : '#eab308'}; font-weight: 600;">
      ${trendAnalysis.direction === 'improving' ? '📈 整体趋势向好，ROI环比提升 ' + trendAnalysis.change + '%' : trendAnalysis.direction === 'declining' ? '📉 整体趋势下滑，ROI环比下降 ' + Math.abs(parseFloat(trendAnalysis.change)) + '%' : '📊 整体趋势平稳'}
    </p>
    <div class="trend-grid">
      ${trendAnalysis.data.slice(-5).map((d: any) => `
        <div class="trend-card">
          <div class="trend-date">${d.date.slice(5)}</div>
          <div class="trend-cost">¥${(d.cost / 1000).toFixed(1)}k</div>
          <div class="trend-leads">${d.leads} 线索</div>
          <div class="trend-roi ${d.avgRoi >= 3 ? 'good' : 'normal'}">ROI ${d.avgRoi.toFixed(2)}</div>
        </div>
      `).join('')}
    </div>
  </div>

  <div class="section">
    <h2 class="section-title">六、问题诊断</h2>
    ${issues.map((issue: any) => `
      <div class="issue ${issue.level}">
        <div class="issue-title">${issue.level === 'danger' ? '⚠️' : issue.level === 'warning' ? '⚡' : 'ℹ️'} ${issue.title}</div>
        <div class="issue-desc">${issue.description}</div>
      </div>
    `).join('')}
  </div>

  <div class="section">
    <h2 class="section-title">七、优化建议</h2>
    ${recommendations.map((rec: string, i: number) => `
      <div class="recommendation">
        <span class="rec-num">${i + 1}</span>
        <span class="rec-text">${rec}</span>
      </div>
    `).join('')}
  </div>

  <div class="section">
    <h2 class="section-title">分析方法说明</h2>
    <div class="method-list">
      <p>本报告基于以下分析方法生成：</p>
      <ul>
        <li><strong>数据聚合分析</strong>：对投放数据按渠道、项目、时间等维度进行聚合统计</li>
        <li><strong>ROI效能评估</strong>：计算各维度的投入产出比，识别高效和低效投放</li>
        <li><strong>趋势分析</strong>：对比前后时段数据，判断整体趋势走向</li>
        <li><strong>阈值诊断</strong>：基于行业基准值，自动识别异常指标和潜在问题</li>
        <li><strong>智能建议</strong>：根据分析结果，结合最佳实践生成优化建议</li>
      </ul>
    </div>
  </div>

  <div class="footer">
    <p>* 本报告数据来源于系统A和系统B的整合数据，分析结果仅供参考。</p>
  </div>
</body>
</html>`

    printWindow.document.write(htmlContent)
    printWindow.document.close()
    setTimeout(() => printWindow.print(), 300)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-dark-accent animate-spin mx-auto mb-4" />
          <p className="text-lg text-white font-medium">AI 正在分析投放数据...</p>
          <p className="text-sm text-dark-textSecondary mt-2">正在进行多维度数据分析，请稍候</p>
        </div>
      </div>
    )
  }

  if (!analysisData) return null
  const { overview, channelAnalysis, projectAnalysis, trendAnalysis, roiAnalysis, issues, recommendations } = analysisData

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="flex items-center gap-2 px-3 py-2 bg-dark-card border border-dark-border rounded-lg text-dark-textSecondary hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />返回
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">投放复盘AI分析报告</h1>
            <p className="text-sm text-dark-textSecondary mt-1">生成时间：{analysisData.generatedAt} · 分析数据量：{data.length} 条</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={performAnalysis} className="flex items-center gap-2 px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white hover:bg-dark-surface transition-colors">
            <RefreshCw className="w-4 h-4" />重新分析
          </button>
          <button onClick={handleDownloadPDF} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white hover:from-purple-700 hover:to-blue-700 transition-colors">
            <Download className="w-4 h-4" />下载PDF报告
          </button>
        </div>
      </div>

      <div ref={reportRef} className="space-y-8">
        {/* 一、整体数据概览 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-dark-accent" />一、整体数据概览
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 text-center">
              <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">¥{overview.totalCost.toLocaleString()}</div>
              <div className="text-sm text-dark-textSecondary mt-1">总消耗</div>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 text-center">
              <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{overview.totalLeads}</div>
              <div className="text-sm text-dark-textSecondary mt-1">总线索量</div>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 text-center">
              <Target className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">¥{overview.avgCpl.toFixed(2)}</div>
              <div className="text-sm text-dark-textSecondary mt-1">平均线索成本</div>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 text-center">
              <TrendingUp className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{overview.avgRoi.toFixed(2)}</div>
              <div className="text-sm text-dark-textSecondary mt-1">平均ROI</div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <div className="text-sm text-dark-textSecondary">总曝光量</div>
              <div className="text-xl font-semibold text-white mt-1">{overview.totalImpressions.toLocaleString()}</div>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <div className="text-sm text-dark-textSecondary">总点击量</div>
              <div className="text-xl font-semibold text-white mt-1">{overview.totalClicks.toLocaleString()}</div>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <div className="text-sm text-dark-textSecondary">平均点击率</div>
              <div className="text-xl font-semibold text-white mt-1">{overview.avgCtr.toFixed(2)}%</div>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <div className="text-sm text-dark-textSecondary">平均参会率</div>
              <div className="text-xl font-semibold text-white mt-1">{overview.avgAttendanceRate.toFixed(1)}%</div>
            </div>
          </div>
        </section>

        {/* 二、渠道效能分析 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-dark-accent" />二、渠道效能分析
          </h2>
          <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-dark-surface">
                  <th className="px-4 py-3 text-left text-sm font-medium text-dark-textSecondary">渠道名称</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-dark-textSecondary">消耗金额</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-dark-textSecondary">线索量</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-dark-textSecondary">线索成本</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-dark-textSecondary">平均ROI</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-dark-textSecondary">效能评级</th>
                </tr>
              </thead>
              <tbody>
                {channelAnalysis.map((channel: any, index: number) => (
                  <tr key={channel.name} className="border-t border-dark-border">
                    <td className="px-4 py-3 text-white font-medium">{channel.name}</td>
                    <td className="px-4 py-3 text-right text-white">¥{channel.cost.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-white">{channel.leads}</td>
                    <td className="px-4 py-3 text-right text-white">¥{channel.cpl.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={channel.avgRoi >= 3 ? 'text-green-400' : channel.avgRoi >= 2.5 ? 'text-yellow-400' : 'text-red-400'}>{channel.avgRoi.toFixed(2)}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`px-2 py-1 rounded text-xs ${index === 0 ? 'bg-green-500/20 text-green-400' : index === channelAnalysis.length - 1 ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {index === 0 ? '优秀' : index === channelAnalysis.length - 1 ? '待优化' : '良好'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>


        {/* 三、项目效果分析 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-dark-accent" />三、项目效果分析
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projectAnalysis.map((project: any, index: number) => (
              <div key={project.name} className="bg-dark-card border border-dark-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">{project.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs ${index === 0 ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    {index === 0 ? '最佳' : `#${index + 1}`}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between"><span className="text-dark-textSecondary text-sm">消耗金额</span><span className="text-white">¥{project.cost.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-dark-textSecondary text-sm">线索量</span><span className="text-white">{project.leads}</span></div>
                  <div className="flex justify-between"><span className="text-dark-textSecondary text-sm">线索成本</span><span className="text-white">¥{project.cpl.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-dark-textSecondary text-sm">平均ROI</span><span className={project.avgRoi >= 3 ? 'text-green-400' : 'text-yellow-400'}>{project.avgRoi.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-dark-textSecondary text-sm">参会率</span><span className="text-white">{project.avgAttendance.toFixed(1)}%</span></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 四、ROI分布分析 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-dark-accent" />四、ROI分布分析
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-green-400">{roiAnalysis.high.count}</div>
              <div className="text-sm text-green-400 mt-1">高ROI (≥3.0)</div>
              <div className="text-xs text-dark-textSecondary mt-2">占比 {roiAnalysis.high.percentage}%</div>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-yellow-400">{roiAnalysis.medium.count}</div>
              <div className="text-sm text-yellow-400 mt-1">中ROI (2.0-3.0)</div>
              <div className="text-xs text-dark-textSecondary mt-2">占比 {roiAnalysis.medium.percentage}%</div>
            </div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-red-400">{roiAnalysis.low.count}</div>
              <div className="text-sm text-red-400 mt-1">低ROI (&lt;2.0)</div>
              <div className="text-xs text-dark-textSecondary mt-2">占比 {roiAnalysis.low.percentage}%</div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2"><TrendingUp className="w-4 h-4 text-green-400" /><span className="text-sm text-dark-textSecondary">最佳表现</span></div>
              <div className="text-white"><span className="font-medium">{roiAnalysis.best.projectName}</span><span className="text-dark-textSecondary mx-2">·</span><span>{roiAnalysis.best.date}</span></div>
              <div className="text-green-400 text-lg font-semibold mt-1">ROI: {roiAnalysis.best.roi.toFixed(2)}</div>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2"><TrendingDown className="w-4 h-4 text-red-400" /><span className="text-sm text-dark-textSecondary">待改进</span></div>
              <div className="text-white"><span className="font-medium">{roiAnalysis.worst.projectName}</span><span className="text-dark-textSecondary mx-2">·</span><span>{roiAnalysis.worst.date}</span></div>
              <div className="text-red-400 text-lg font-semibold mt-1">ROI: {roiAnalysis.worst.roi.toFixed(2)}</div>
            </div>
          </div>
        </section>

        {/* 五、趋势分析 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-dark-accent" />五、趋势分析
          </h2>
          <div className="bg-dark-card border border-dark-border rounded-xl p-5">
            <div className="flex items-center gap-3 mb-4">
              {trendAnalysis.direction === 'improving' ? (
                <><TrendingUp className="w-6 h-6 text-green-400" /><span className="text-green-400 font-medium">整体趋势向好</span><span className="text-dark-textSecondary text-sm">ROI环比提升 {trendAnalysis.change}%</span></>
              ) : trendAnalysis.direction === 'declining' ? (
                <><TrendingDown className="w-6 h-6 text-red-400" /><span className="text-red-400 font-medium">整体趋势下滑</span><span className="text-dark-textSecondary text-sm">ROI环比下降 {Math.abs(parseFloat(trendAnalysis.change))}%</span></>
              ) : (
                <><Activity className="w-6 h-6 text-yellow-400" /><span className="text-yellow-400 font-medium">整体趋势平稳</span></>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {trendAnalysis.data.slice(-5).map((day: any) => (
                <div key={day.date} className="bg-dark-surface rounded-lg p-3 text-center">
                  <div className="text-xs text-dark-textSecondary">{day.date.slice(5)}</div>
                  <div className="text-white font-medium mt-1">¥{(day.cost / 1000).toFixed(1)}k</div>
                  <div className="text-xs text-dark-textSecondary mt-1">{day.leads} 线索</div>
                  <div className={`text-sm font-medium mt-1 ${day.avgRoi >= 3 ? 'text-green-400' : 'text-yellow-400'}`}>ROI {day.avgRoi.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 六、问题诊断 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-dark-accent" />六、问题诊断
          </h2>
          <div className="space-y-3">
            {issues.map((issue: any, index: number) => (
              <div key={index} className={`rounded-lg p-4 border-l-4 ${issue.level === 'danger' ? 'bg-red-500/10 border-red-500' : issue.level === 'warning' ? 'bg-yellow-500/10 border-yellow-500' : 'bg-blue-500/10 border-blue-500'}`}>
                <div className="flex items-center gap-2 mb-1">
                  {issue.level === 'danger' ? <AlertTriangle className="w-4 h-4 text-red-400" /> : issue.level === 'warning' ? <AlertTriangle className="w-4 h-4 text-yellow-400" /> : <CheckCircle className="w-4 h-4 text-blue-400" />}
                  <span className={`font-medium ${issue.level === 'danger' ? 'text-red-400' : issue.level === 'warning' ? 'text-yellow-400' : 'text-blue-400'}`}>{issue.title}</span>
                </div>
                <p className="text-dark-textSecondary text-sm ml-6">{issue.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 七、优化建议 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-dark-accent" />七、优化建议
          </h2>
          <div className="space-y-3">
            {recommendations.map((rec: string, index: number) => (
              <div key={index} className="bg-green-500/10 border-l-4 border-green-500 rounded-r-lg p-4">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 text-sm font-medium">{index + 1}</span>
                  <p className="text-white text-sm leading-relaxed">{rec}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 分析说明 */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-dark-accent" />分析方法说明
          </h2>
          <div className="bg-dark-card border border-dark-border rounded-xl p-5">
            <div className="text-dark-textSecondary text-sm leading-relaxed space-y-3">
              <p>本报告基于以下分析方法生成：</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><span className="text-white">数据聚合分析</span>：对投放数据按渠道、项目、时间等维度进行聚合统计</li>
                <li><span className="text-white">ROI效能评估</span>：计算各维度的投入产出比，识别高效和低效投放</li>
                <li><span className="text-white">趋势分析</span>：对比前后时段数据，判断整体趋势走向</li>
                <li><span className="text-white">阈值诊断</span>：基于行业基准值，自动识别异常指标和潜在问题</li>
                <li><span className="text-white">智能建议</span>：根据分析结果，结合最佳实践生成优化建议</li>
              </ul>
              <p className="mt-4 text-xs text-dark-textSecondary">* 本报告数据来源于系统A和系统B的整合数据，分析结果仅供参考。</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
