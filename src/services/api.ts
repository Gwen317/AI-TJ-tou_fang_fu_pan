// API 服务层 - 用于接入真实接口

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

// 通用请求函数
async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  const result: ApiResponse<T> = await response.json()
  
  if (result.code !== 200) {
    throw new Error(result.message || '请求失败')
  }

  return result.data
}

// 投放复盘分析相关 API
export const replayAnalysisApi = {
  // 获取投放复盘分析数据
  getReplayAnalysisData: (params?: {
    startDate?: string
    endDate?: string
    projectName?: string
    channel?: string
  }) => {
    const queryParams = new URLSearchParams()
    if (params?.startDate) queryParams.append('startDate', params.startDate)
    if (params?.endDate) queryParams.append('endDate', params.endDate)
    if (params?.projectName) queryParams.append('projectName', params.projectName)
    if (params?.channel) queryParams.append('channel', params.channel)
    
    const query = queryParams.toString()
    return request(`/replay-analysis${query ? `?${query}` : ''}`)
  },

  // 获取数据摘要
  getSummary: (params?: {
    startDate?: string
    endDate?: string
  }) => {
    const queryParams = new URLSearchParams()
    if (params?.startDate) queryParams.append('startDate', params.startDate)
    if (params?.endDate) queryParams.append('endDate', params.endDate)
    
    const query = queryParams.toString()
    return request(`/replay-analysis/summary${query ? `?${query}` : ''}`)
  },

  // 从系统A获取数据
  getSystemAData: (params?: {
    startDate?: string
    endDate?: string
  }) => {
    const queryParams = new URLSearchParams()
    if (params?.startDate) queryParams.append('startDate', params.startDate)
    if (params?.endDate) queryParams.append('endDate', params.endDate)
    
    const query = queryParams.toString()
    return request(`/system-a/data${query ? `?${query}` : ''}`)
  },

  // 从系统B获取数据
  getSystemBData: (params?: {
    startDate?: string
    endDate?: string
  }) => {
    const queryParams = new URLSearchParams()
    if (params?.startDate) queryParams.append('startDate', params.startDate)
    if (params?.endDate) queryParams.append('endDate', params.endDate)
    
    const query = queryParams.toString()
    return request(`/system-b/data${query ? `?${query}` : ''}`)
  },
}

