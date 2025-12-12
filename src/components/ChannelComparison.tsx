import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import { ChannelData } from '../data/mockData'
import { DollarSign, Eye, MousePointerClick, Users, Target } from 'lucide-react'

interface ChannelComparisonProps {
  data: ChannelData[]
}

export default function ChannelComparison({ data }: ChannelComparisonProps) {
  const colors = ['#3b82f6', '#10b981']

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl">
          <p className="text-sm font-medium text-white mb-2">{payload[0].payload.name}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-xs text-dark-textSecondary">
              {entry.name}: {entry.value}{entry.name === 'CPM' || entry.name === 'CPL' || entry.name === '花费' || entry.name === '千次展现均价' || entry.name === '表单预约成本' || entry.name === '目标转化成本' ? '元' : entry.name.includes('率') || entry.name.includes('参会率') ? '%' : ''}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      <h2 className="text-lg font-semibold text-white mb-6">渠道效能对比</h2>
      
      {/* 详细指标表格 */}
      <div className="mb-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-dark-border">
              <th className="text-left p-3 text-xs font-medium text-dark-textSecondary">指标</th>
              {data.map((channel, index) => (
                <th key={index} className="text-right p-3 text-xs font-medium text-white">{channel.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-dark-border/50">
              <td className="p-3 text-sm text-dark-textSecondary">花费</td>
              {data.map((channel, index) => (
                <td key={index} className="text-right p-3 text-sm text-white">¥{channel.cost?.toLocaleString() || '-'}</td>
              ))}
            </tr>
            <tr className="border-b border-dark-border/50">
              <td className="p-3 text-sm text-dark-textSecondary">曝光次数</td>
              {data.map((channel, index) => (
                <td key={index} className="text-right p-3 text-sm text-white">{channel.impressions?.toLocaleString() || '-'}</td>
              ))}
            </tr>
            <tr className="border-b border-dark-border/50">
              <td className="p-3 text-sm text-dark-textSecondary">千次展现均价</td>
              {data.map((channel, index) => (
                <td key={index} className="text-right p-3 text-sm text-white">¥{channel.cpm?.toFixed(2) || '-'}</td>
              ))}
            </tr>
            <tr className="border-b border-dark-border/50">
              <td className="p-3 text-sm text-dark-textSecondary">点击次数</td>
              {data.map((channel, index) => (
                <td key={index} className="text-right p-3 text-sm text-white">{channel.clicks?.toLocaleString() || '-'}</td>
              ))}
            </tr>
            {data.some(c => c.ctr) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">点击率</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.ctr ? `${channel.ctr.toFixed(2)}%` : '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.impressionUsers) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">曝光人数</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.impressionUsers?.toLocaleString() || '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.clickUsers) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">点击人数</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.clickUsers?.toLocaleString() || '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.formBookingRate) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">表单预约率</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.formBookingRate ? `${channel.formBookingRate.toFixed(2)}%` : '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.formBookingCount) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">表单预约人数</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.formBookingCount || '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.formBookingCost) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">表单预约成本（人数）</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.formBookingCost ? `¥${channel.formBookingCost.toFixed(2)}` : '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.targetConversions) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">目标转化量</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.targetConversions || '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.targetConversionCost) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">目标转化成本</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.targetConversionCost ? `¥${channel.targetConversionCost.toFixed(2)}` : '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.cpl) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">线索成本(CPL)</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.cpl ? `¥${channel.cpl.toFixed(2)}` : '-'}</td>
                ))}
              </tr>
            )}
            {data.some(c => c.attendanceRate) && (
              <tr className="border-b border-dark-border/50">
                <td className="p-3 text-sm text-dark-textSecondary">参会率</td>
                {data.map((channel, index) => (
                  <td key={index} className="text-right p-3 text-sm text-white">{channel.attendanceRate ? `${channel.attendanceRate.toFixed(1)}%` : '-'}</td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-8">
        {/* CPM对比图表 */}
        <div>
          <h3 className="text-sm font-medium text-dark-textSecondary mb-4">千次展现均价 (CPM) 对比</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.map(item => ({ name: item.name, CPM: item.cpm }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#253159" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: 'CPM (元)', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8' } }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="CPM" radius={[8, 8, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* CPL对比图表（如果有） */}
        {data.some(c => c.cpl) && (
          <div>
            <h3 className="text-sm font-medium text-dark-textSecondary mb-4">线索成本 (CPL) 对比</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.map(item => ({ name: item.name, CPL: item.cpl || 0 }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#253159" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" label={{ value: 'CPL (元)', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8' } }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="CPL" radius={[8, 8, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* 参会率对比图表（如果有） */}
        {data.some(c => c.attendanceRate) && (
          <div>
            <h3 className="text-sm font-medium text-dark-textSecondary mb-4">参会率对比</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.map(item => ({ name: item.name, 参会率: item.attendanceRate || 0 }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#253159" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" label={{ value: '参会率 (%)', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8' } }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="参会率" radius={[8, 8, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* 结论展示 */}
        <div className="bg-dark-surface rounded-lg p-4 border border-dark-border">
          <p className="text-sm text-white mb-2">📊 分析结论：</p>
          <p className="text-xs text-dark-textSecondary">
            {data[0]?.name === '巨量引擎' && data[1]?.name === '腾讯广点通' && (
              <>
                巨量引擎获客成本较低（CPL: ¥{data[0].cpl?.toFixed(2)}），但腾讯广点通后端参会率更高（{data[1].attendanceRate?.toFixed(1)}% vs {data[0].attendanceRate?.toFixed(1)}%），
                建议根据业务目标平衡投放策略。
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
