# API 接口接入说明

## 当前状态

**目前使用的是模拟数据（Mock Data）**，数据来源：`src/data/mockData.ts`

## 已创建的 API 服务层

已创建 `src/services/api.ts` 文件，包含以下接口：

### 1. 获取投放复盘分析数据
```typescript
replayAnalysisApi.getReplayAnalysisData(params?: {
  startDate?: string
  endDate?: string
  projectName?: string
  channel?: string
})
```

### 2. 获取数据摘要
```typescript
replayAnalysisApi.getSummary(params?: {
  startDate?: string
  endDate?: string
})
```

### 3. 从系统A获取数据
```typescript
replayAnalysisApi.getSystemAData(params?: {
  startDate?: string
  endDate?: string
})
```

### 4. 从系统B获取数据
```typescript
replayAnalysisApi.getSystemBData(params?: {
  startDate?: string
  endDate?: string
})
```

## 如何接入真实接口

### 步骤1：配置 API 基础地址

创建 `.env` 文件（项目根目录）：
```env
VITE_API_BASE_URL=http://your-api-server.com/api
```

或者直接在代码中修改 `src/services/api.ts` 中的 `API_BASE_URL`。

### 步骤2：接口数据格式要求

接口需要返回以下格式的数据：

```typescript
{
  code: 200,
  message: "success",
  data: {
    list: [
      {
        id: string,
        date: string,           // 格式: "2024-01-15"
        projectName: string,    // 项目名称
        channel: string,        // 投放渠道
        cost: number,          // 消耗金额
        impressions: number,   // 展示量
        clicks: number,        // 点击量
        ctr: number,           // 点击率（百分比）
        leads: number,        // 线索量
        cpl: number,          // 线索成本
        attendanceRate: number, // 参会率（百分比）
        conversionRate: number, // 转化率（百分比）
        roi: number,          // ROI
        dataSource: string     // 数据来源：'系统A' 或 '系统B'
      },
      // ... 更多数据
    ]
  }
}
```

### 步骤3：启用真实接口

在开发环境中，页面会显示一个开关，可以切换使用真实接口或模拟数据。

生产环境中，修改 `src/pages/ReplayAnalysis.tsx`：
```typescript
const [useRealApi, setUseRealApi] = useState(true) // 改为 true
```

### 步骤4：处理接口错误

如果接口调用失败，系统会自动回退到模拟数据，确保页面正常显示。

## 接口地址示例

假设你的后端接口地址为：
- `http://localhost:8080/api/replay-analysis` - 获取投放复盘数据
- `http://localhost:8080/api/replay-analysis/summary` - 获取摘要数据
- `http://localhost:8080/api/system-a/data` - 系统A数据
- `http://localhost:8080/api/system-b/data` - 系统B数据

## 注意事项

1. **跨域问题**：如果前端和后端不在同一域名，需要配置 CORS
2. **认证**：如果接口需要认证，需要在 `api.ts` 中添加 token
3. **数据格式**：如果后端返回的数据格式不同，需要修改 `ReplayAnalysis.tsx` 中的数据适配逻辑

## 当前使用的数据

- **数据源**：`src/data/mockData.ts` 中的 `replayAnalysisData`
- **数据量**：20 条模拟记录
- **数据字段**：包含日期、项目名称、渠道、消耗、展示、点击、线索、成本、参会率、转化率、ROI 等

