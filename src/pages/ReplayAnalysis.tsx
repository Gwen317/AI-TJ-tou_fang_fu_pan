import { useState } from 'react'
import MultiTable, { Column } from '../components/MultiTable'
import AIAnalysisReport from '../components/AIAnalysisReport'
import { replayAnalysisData, ReplayAnalysisRecord } from '../data/mockData'
import { exportToExcel } from '../utils/exportUtils'
import { TrendingUp, TrendingDown, DollarSign, Users, Target, Calendar } from 'lucide-react'

export default function ReplayAnalysis() {
  const [showAIReport, setShowAIReport] = useState(false)
  const [selectedData, setSelectedData] = useState<ReplayAnalysisRecord[]>([])
  const [data] = useState<ReplayAnalysisRecord[]>(replayAnalysisData)
  const columns: Column<ReplayAnalysisRecord>[] = [
    { key: 'date', title: '日期', width: 120, fixed: 'left', sortable: true, filterable: true,
      render: (value) => (<div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-dark-textSecondary" /><span>{value}</span></div>) },
    { key: 'projectName', title: '项目名称', width: 150, sortable: true, filterable: true,
      render: (value) => (<span className="font-medium text-white">{value}</span>) },
    { key: 'channel', title: '投放渠道', width: 120, sortable: true, filterable: true,
      render: (value) => {
        const colors: Record<string, string> = { '巨量引擎': 'bg-blue-500/20 text-blue-400', '腾讯广点通': 'bg-green-500/20 text-green-400', '百度信息流': 'bg-purple-500/20 text-purple-400' }
        return (<span className={`px-2 py-1 rounded text-xs ${colors[value] || 'bg-gray-500/20 text-gray-400'}`}>{value}</span>)
      }
    },
    { key: 'cost', title: '消耗金额', width: 130, sortable: true,
      render: (value) => (<span className="text-white font-medium">¥{Number(value).toLocaleString()}</span>) },
    { key: 'impressions', title: '展示量', width: 120, sortable: true, render: (value) => (<span className="text-white">{Number(value).toLocaleString()}</span>) },
    { key: 'clicks', title: '点击量', width: 120, sortable: true, render: (value) => (<span className="text-white">{Number(value).toLocaleString()}</span>) },
    { key: 'ctr', title: '点击率', width: 100, sortable: true,
      render: (value) => { const n = Number(value); const c = n > 2 ? 'text-dark-success' : n > 1 ? 'text-yellow-400' : 'text-dark-danger'; return (<span className={c}>{n.toFixed(2)}%</span>) }
    },
    { key: 'cpm', title: '千次展现均价', width: 130, sortable: true,
      render: (value, record) => { const cpm = record.cpm || (record.impressions ? (record.cost / record.impressions * 1000) : 0); return cpm > 0 ? <span className="text-white">¥{cpm.toFixed(2)}</span> : <span className="text-dark-textSecondary">-</span> }
    },
    { key: 'leads', title: '线索量', width: 100, sortable: true,
      render: (value) => (<div className="flex items-center gap-1"><Users className="w-4 h-4 text-dark-accent" /><span className="text-white">{value}</span></div>) },
    { key: 'cpl', title: '线索成本', width: 120, sortable: true,
      render: (value) => { const n = Number(value); const c = n < 100 ? 'text-dark-success' : n < 200 ? 'text-yellow-400' : 'text-dark-danger'; return (<span className={c}>¥{n.toFixed(2)}</span>) }
    },
    { key: 'attendanceRate', title: '参会率', width: 100, sortable: true,
      render: (value) => { const n = Number(value); const c = n > 30 ? 'text-dark-success' : n > 20 ? 'text-yellow-400' : 'text-dark-danger'; return (<span className={c}>{n.toFixed(1)}%</span>) }
    },
    { key: 'conversionRate', title: '转化率', width: 100, sortable: true,
      render: (value) => { const n = Number(value); const c = n > 5 ? 'text-dark-success' : n > 3 ? 'text-yellow-400' : 'text-dark-danger'; return (<span className={c}>{n.toFixed(2)}%</span>) }
    },
    { key: 'roi', title: 'ROI', width: 100, sortable: true,
      render: (value) => { const n = Number(value); const c = n > 3 ? 'text-dark-success' : n > 2 ? 'text-yellow-400' : 'text-dark-danger'; const Icon = n > 2 ? TrendingUp : TrendingDown; return (<div className="flex items-center gap-1"><Icon className={`w-4 h-4 ${c}`} /><span className={c}>{n.toFixed(2)}</span></div>) }
    },
    { key: 'dataSource', title: '数据来源', width: 120, fixed: 'right', filterable: true,
      render: (value) => { const colors: Record<string, string> = { '系统A': 'bg-blue-500/10 border-blue-500/30 text-blue-400', '系统B': 'bg-green-500/10 border-green-500/30 text-green-400' }; return (<span className={`px-2 py-1 rounded border text-xs ${colors[value] || 'bg-gray-500/10 border-gray-500/30 text-gray-400'}`}>{value}</span>) }
    }
  ]

  const handleExport = (exportData: ReplayAnalysisRecord[]) => {
    const columnDefs = columns.map(col => ({ key: col.key, title: col.title }))
    exportToExcel(exportData, '投放复盘分析数据', columnDefs)
  }



  const handleAIAnalysis = (selectedRows: ReplayAnalysisRecord[]) => {
    setSelectedData(selectedRows.length > 0 ? selectedRows : data)
    setShowAIReport(true)
  }

  const summary = {
    totalCost: data.reduce((sum, item) => sum + item.cost, 0),
    totalLeads: data.reduce((sum, item) => sum + item.leads, 0),
    avgCpl: data.length > 0 ? data.reduce((sum, item) => sum + item.cpl, 0) / data.length : 0,
    avgRoi: data.length > 0 ? data.reduce((sum, item) => sum + item.roi, 0) / data.length : 0
  }

  if (showAIReport) {
    return <AIAnalysisReport data={selectedData} onBack={() => setShowAIReport(false)} />
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">投放复盘分析系统</h1>
        <p className="text-sm text-dark-textSecondary">整合多系统数据，提供多维度的可视化分析和AI智能洞察</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-dark-card border border-dark-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-dark-textSecondary">总消耗</span><DollarSign className="w-5 h-5 text-dark-success" /></div>
          <div className="text-2xl font-bold text-white">¥{summary.totalCost.toLocaleString()}</div>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-dark-textSecondary">总线索量</span><Users className="w-5 h-5 text-dark-accent" /></div>
          <div className="text-2xl font-bold text-white">{summary.totalLeads.toLocaleString()}</div>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-dark-textSecondary">平均线索成本</span><Target className="w-5 h-5 text-yellow-400" /></div>
          <div className="text-2xl font-bold text-white">¥{summary.avgCpl.toFixed(2)}</div>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-dark-textSecondary">平均ROI</span><TrendingUp className="w-5 h-5 text-dark-success" /></div>
          <div className="text-2xl font-bold text-white">{summary.avgRoi.toFixed(2)}</div>
        </div>
      </div>



      <MultiTable columns={columns} data={data} pagination={{ pageSize: 20, showSizeChanger: true }} onExport={handleExport} onAIAnalysis={handleAIAnalysis} rowKey="id" />
    </div>
  )
}
