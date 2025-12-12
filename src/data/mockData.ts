// 模拟数据文件

export interface KPIData {
  name: string
  value: string | number
  change: number
  trend: 'up' | 'down' | 'stable'
  isWarning?: boolean
}

// 全局数据概览完整指标
export interface GlobalOverviewData {
  cost: number // 花费
  impressions: number // 曝光次数
  cpm: number // 千次曝光成本
  clicks: number // 点击次数
  ctr: number // 点击率
  leads: number // 线索量
  cpl: number // 线索成本
  allocatedLeads: number // 分配线索
  allocationRate: number // 分配率
  attendanceCount: number // 参会人次
  attendanceRate: number // 参会率
}

export interface MaterialData {
  id: string
  name: string
  cost: number
  cpa: number
  quadrant: 'explosive' | 'blackhole' | 'potential' | 'observe'
  videoUrl?: string
  type?: 'video' | 'image' // 素材类型
  thumbnail?: string // 缩略图
  // 视频素材完整指标
  impressions?: number // 展示数
  cpm?: number // 平均千次展现费用
  clicks?: number // 点击数
  ctr?: number // 点击率
  cpc?: number // 平均点击单价
  conversions?: number // 转化数
  conversionCost?: number // 平均转化成本
  conversionRate?: number // 转化率
  playCount?: number // 播放量
  play3sCount?: number // 3秒播放数
  play25Rate?: number // 25%进度播放数
  play50Rate?: number // 50%进度播放数
  play75Rate?: number // 75%进度播放数
  play99Rate?: number // 99%进度播放数
  avgPlayDuration?: number // 平均单次播放时长
  completeRate?: number // 完播率
  // 图片素材完整指标
  impressionUsers?: number // 曝光人数
  clickUsers?: number // 点击人数
  formBookingRate?: number // 表单预约率
  formBookingCount?: number // 表单预约人数
  formBookingCost?: number // 表单预约成本
  targetConversions?: number // 目标转化量
  targetConversionCost?: number // 目标转化成本
}

export interface VideoMetrics {
  id: string
  name: string
  play3sRate: number
  play50Rate: number
  completeRate: number
  conversionRate: number
  lossAnalysis: {
    stage: string
    value: number
  }[]
}

// 渠道数据完整指标
export interface ChannelData {
  name: string
  cost: number // 花费
  impressions: number // 曝光次数
  cpm: number // 千次展现均价
  clicks: number // 点击次数
  ctr?: number // 点击率（广点通）
  impressionUsers?: number // 曝光人数（广点通）
  clickUsers?: number // 点击人数（广点通）
  formBookingRate?: number // 表单预约率（广点通）
  formBookingCount?: number // 表单预约人数
  formBookingCost?: number // 表单预约成本（人数）
  targetConversions?: number // 目标转化量
  targetConversionCost?: number // 目标转化成本
  cpl?: number // 线索成本（巨量）
  attendanceRate?: number // 参会率
}

// 人群包数据完整指标
export interface CrowdData {
  date: string
  middleLibrary: {
    cost: number // 花费
    impressions: number // 曝光次数
    cpm: number // 千次展现均价
    clicks: number // 点击次数
    ctr: number // 点击率
    impressionUsers: number // 曝光人数
    clickUsers: number // 点击人数
    formBookingRate: number // 表单预约率
    formBookingCount: number // 表单预约人数
    formBookingCost: number // 表单预约成本（人数）
    targetConversions: number // 目标转化量
    targetConversionCost: number // 目标转化成本
    leads: number // 线索量
    cpl: number // 线索成本
    allocatedLeads: number // 分配线索
    allocationRate: number // 分配率
    attendanceCount: number // 参会人次
    attendanceRate: number // 参会率
    dealAmount: number // 成交金额
  }
  normal: {
    cost: number
    impressions: number
    cpm: number
    clicks: number
    ctr: number
    impressionUsers: number
    clickUsers: number
    formBookingRate: number
    formBookingCount: number
    formBookingCost: number
    targetConversions: number
    targetConversionCost: number
    leads: number
    cpl: number
    allocatedLeads: number
    allocationRate: number
    attendanceCount: number
    attendanceRate: number
    dealAmount: number
  }
}

// 全局数据概览完整数据
export const globalOverviewData: GlobalOverviewData = {
  cost: 125000,
  impressions: 2850000,
  cpm: 43.86,
  clicks: 34200,
  ctr: 1.20,
  leads: 350,
  cpl: 357.14,
  allocatedLeads: 315,
  allocationRate: 90.0,
  attendanceCount: 142,
  attendanceRate: 45.1
}

// KPI数据（扩展版）
export const kpiData: KPIData[] = [
  {
    name: '总花费',
    value: '¥ 125,000',
    change: 12,
    trend: 'up'
  },
  {
    name: '曝光次数',
    value: '2,850,000',
    change: 8,
    trend: 'up'
  },
  {
    name: '千次曝光成本',
    value: '¥ 43.86',
    change: -2,
    trend: 'down'
  },
  {
    name: '点击次数',
    value: '34,200',
    change: 10,
    trend: 'up'
  },
  {
    name: '点击率',
    value: '1.20%',
    change: 0.1,
    trend: 'up'
  },
  {
    name: '总线索量',
    value: '350 个',
    change: 5,
    trend: 'up'
  },
  {
    name: '线索成本',
    value: '¥ 357.1',
    change: 8,
    trend: 'up',
    isWarning: true
  },
  {
    name: '分配线索',
    value: '315 个',
    change: 4,
    trend: 'up'
  },
  {
    name: '分配率',
    value: '90.0%',
    change: -1,
    trend: 'down'
  },
  {
    name: '参会人次',
    value: '142 人',
    change: 6,
    trend: 'up'
  },
  {
    name: '参会率',
    value: '45.1%',
    change: 0.5,
    trend: 'up'
  }
]

// 项目分析数据（按项目）
export const projectAnalysisData: Record<'科技营销获客' | '思想领导力涨粉' | '老板云', ProjectAnalysisData> = {
  '科技营销获客': {
    projectName: '科技营销获客',
    cost: 75000,
    impressions: 1650000,
    cpm: 45.45,
    clicks: 19800,
    ctr: 1.20,
    impressionUsers: 1150000,
    clickUsers: 13800,
    formBookingRate: 12.5,
    formBookingCount: 180,
    formBookingCost: 416.67,
    targetConversions: 200,
    targetConversionCost: 375.00,
    leads: 190,
    cpl: 394.74,
    allocatedLeads: 171,
    allocationRate: 90.0,
    attendanceCount: 80,
    attendanceRate: 42.1
  },
  '思想领导力涨粉': {
    projectName: '思想领导力涨粉',
    cost: 50000,
    impressions: 1200000,
    cpm: 41.67,
    clicks: 14400,
    ctr: 1.20,
    conversions: 720,
    conversionCost: 69.44
  },
  '老板云': {
    projectName: '老板云',
    cost: 45000,
    impressions: 1050000,
    cpm: 42.86,
    clicks: 12600,
    ctr: 1.20,
    impressionUsers: 700000,
    clickUsers: 8400,
    targetConversions: 150,
    targetConversionCost: 300.00
  }
}

// 素材象限数据（完整指标）
export const materialData: MaterialData[] = [
  // 视频素材
  { 
    id: 'M001', 
    name: '科技营销视频A', 
    cost: 45000, 
    cpa: 280, 
    quadrant: 'explosive',
    type: 'video',
    impressions: 980000,
    cpm: 45.92,
    clicks: 11760,
    ctr: 1.20,
    cpc: 3.83,
    conversions: 160,
    conversionCost: 281.25,
    conversionRate: 1.36,
    playCount: 850000,
    play3sCount: 722500,
    play25Rate: 85,
    play50Rate: 72,
    play75Rate: 65,
    play99Rate: 58,
    avgPlayDuration: 45,
    completeRate: 58
  },
  { 
    id: 'M002', 
    name: '老板云宣传片', 
    cost: 38000, 
    cpa: 320, 
    quadrant: 'explosive',
    type: 'video',
    impressions: 820000,
    cpm: 46.34,
    clicks: 9840,
    ctr: 1.20,
    cpc: 3.86,
    conversions: 118,
    conversionCost: 322.03,
    conversionRate: 1.20,
    playCount: 720000,
    play3sCount: 561600,
    play25Rate: 78,
    play50Rate: 65,
    play75Rate: 58,
    play99Rate: 52,
    avgPlayDuration: 38,
    completeRate: 52
  },
  { 
    id: 'M003', 
    name: '思想领导力视频', 
    cost: 52000, 
    cpa: 680, 
    quadrant: 'blackhole',
    type: 'video',
    impressions: 1150000,
    cpm: 45.22,
    clicks: 13800,
    ctr: 1.20,
    cpc: 3.77,
    conversions: 76,
    conversionCost: 684.21,
    conversionRate: 0.55,
    playCount: 950000,
    play3sCount: 589000,
    play25Rate: 62,
    play50Rate: 48,
    play75Rate: 40,
    play99Rate: 35,
    avgPlayDuration: 28,
    completeRate: 35
  },
  { 
    id: 'M004', 
    name: '产品介绍视频', 
    cost: 15000, 
    cpa: 420, 
    quadrant: 'blackhole',
    type: 'video',
    impressions: 350000,
    cpm: 42.86,
    clicks: 4200,
    ctr: 1.20,
    cpc: 3.57,
    conversions: 35,
    conversionCost: 428.57,
    conversionRate: 0.83,
    playCount: 300000,
    play3sCount: 210000,
    play25Rate: 70,
    play50Rate: 55,
    play75Rate: 48,
    play99Rate: 42,
    avgPlayDuration: 32,
    completeRate: 42
  },
  { 
    id: 'M005', 
    name: '案例分享视频', 
    cost: 8000, 
    cpa: 250, 
    quadrant: 'potential',
    type: 'video',
    impressions: 190000,
    cpm: 42.11,
    clicks: 2280,
    ctr: 1.20,
    cpc: 3.51,
    conversions: 32,
    conversionCost: 250.00,
    conversionRate: 1.40,
    playCount: 165000,
    play3sCount: 145200,
    play25Rate: 88,
    play50Rate: 75,
    play75Rate: 68,
    play99Rate: 62,
    avgPlayDuration: 52,
    completeRate: 62
  },
  { 
    id: 'M006', 
    name: '行业洞察视频', 
    cost: 12000, 
    cpa: 380, 
    quadrant: 'potential',
    type: 'video',
    impressions: 280000,
    cpm: 42.86,
    clicks: 3360,
    ctr: 1.20,
    cpc: 3.57,
    conversions: 31,
    conversionCost: 387.10,
    conversionRate: 0.92,
    playCount: 240000,
    play3sCount: 168000,
    play25Rate: 70,
    play50Rate: 55,
    play75Rate: 50,
    play99Rate: 45,
    avgPlayDuration: 35,
    completeRate: 45
  },
  // 图片素材
  { 
    id: 'M007', 
    name: '品牌宣传图片', 
    cost: 22000, 
    cpa: 550, 
    quadrant: 'observe',
    type: 'image',
    impressions: 510000,
    cpm: 43.14,
    clicks: 6120,
    ctr: 1.20,
    impressionUsers: 340000,
    clickUsers: 4080,
    formBookingRate: 10.5,
    formBookingCount: 40,
    formBookingCost: 550.00,
    targetConversions: 50,
    targetConversionCost: 440.00
  },
  { 
    id: 'M008', 
    name: '客户见证图片', 
    cost: 18000, 
    cpa: 480, 
    quadrant: 'observe',
    type: 'image',
    impressions: 420000,
    cpm: 42.86,
    clicks: 5040,
    ctr: 1.20,
    impressionUsers: 280000,
    clickUsers: 3360,
    formBookingRate: 11.2,
    formBookingCount: 37,
    formBookingCost: 486.49,
    targetConversions: 45,
    targetConversionCost: 400.00
  },
]

// 视频深度指标
export const videoMetrics: VideoMetrics[] = [
  {
    id: 'V001',
    name: '科技营销视频A',
    play3sRate: 85,
    play50Rate: 72,
    completeRate: 58,
    conversionRate: 12.5,
    lossAnalysis: [
      { stage: '3秒播放', value: 100 },
      { stage: '50%进度', value: 85 },
      { stage: '完播', value: 72 },
      { stage: '转化', value: 12.5 }
    ]
  },
  {
    id: 'V002',
    name: '老板云宣传片',
    play3sRate: 78,
    play50Rate: 65,
    completeRate: 52,
    conversionRate: 10.8,
    lossAnalysis: [
      { stage: '3秒播放', value: 100 },
      { stage: '50%进度', value: 78 },
      { stage: '完播', value: 65 },
      { stage: '转化', value: 10.8 }
    ]
  },
  {
    id: 'V003',
    name: '思想领导力视频',
    play3sRate: 62,
    play50Rate: 48,
    completeRate: 35,
    conversionRate: 5.2,
    lossAnalysis: [
      { stage: '3秒播放', value: 100 },
      { stage: '50%进度', value: 62 },
      { stage: '完播', value: 48 },
      { stage: '转化', value: 5.2 }
    ]
  },
  {
    id: 'V004',
    name: '产品介绍视频',
    play3sRate: 70,
    play50Rate: 55,
    completeRate: 42,
    conversionRate: 7.8,
    lossAnalysis: [
      { stage: '3秒播放', value: 100 },
      { stage: '50%进度', value: 70 },
      { stage: '完播', value: 55 },
      { stage: '转化', value: 7.8 }
    ]
  },
  {
    id: 'V005',
    name: '案例分享视频',
    play3sRate: 88,
    play50Rate: 75,
    completeRate: 62,
    conversionRate: 14.2,
    lossAnalysis: [
      { stage: '3秒播放', value: 100 },
      { stage: '50%进度', value: 88 },
      { stage: '完播', value: 75 },
      { stage: '转化', value: 14.2 }
    ]
  }
]

// 渠道数据（完整指标）
export const channelData: ChannelData[] = [
  {
    name: '巨量引擎',
    cost: 75000,
    impressions: 1650000,
    cpm: 45.45,
    clicks: 19800,
    formBookingCount: 180,
    formBookingCost: 416.67,
    targetConversions: 200,
    targetConversionCost: 375.00,
    cpl: 320.5,
    attendanceRate: 38
  },
  {
    name: '腾讯广点通',
    cost: 50000,
    impressions: 1200000,
    cpm: 41.67,
    clicks: 14400,
    ctr: 1.20,
    impressionUsers: 850000,
    clickUsers: 10200,
    formBookingRate: 12.5,
    formBookingCount: 170,
    formBookingCost: 294.12,
    targetConversions: 180,
    targetConversionCost: 277.78,
    attendanceRate: 52
  }
]

// 人群包数据（最近7天，完整指标）
export const crowdData: CrowdData[] = [
  {
    date: '2024-01-15',
    middleLibrary: {
      cost: 42000, impressions: 980000, cpm: 42.86, clicks: 11760, ctr: 1.20,
      impressionUsers: 650000, clickUsers: 7800, formBookingRate: 15.2,
      formBookingCount: 100, formBookingCost: 420.00, targetConversions: 120,
      targetConversionCost: 350.00, leads: 95, cpl: 442.11,
      allocatedLeads: 86, allocationRate: 90.5, attendanceCount: 55,
      attendanceRate: 57.9, dealAmount: 125000
    },
    normal: {
      cost: 32000, impressions: 750000, cpm: 42.67, clicks: 9000, ctr: 1.20,
      impressionUsers: 500000, clickUsers: 6000, formBookingRate: 12.8,
      formBookingCount: 85, formBookingCost: 376.47, targetConversions: 100,
      targetConversionCost: 320.00, leads: 80, cpl: 400.00,
      allocatedLeads: 72, allocationRate: 90.0, attendanceCount: 28,
      attendanceRate: 35.0, dealAmount: 68000
    }
  },
  {
    date: '2024-01-16',
    middleLibrary: {
      cost: 43500, impressions: 1015000, cpm: 42.86, clicks: 12180, ctr: 1.20,
      impressionUsers: 670000, clickUsers: 8040, formBookingRate: 15.5,
      formBookingCount: 105, formBookingCost: 414.29, targetConversions: 125,
      targetConversionCost: 348.00, leads: 100, cpl: 435.00,
      allocatedLeads: 91, allocationRate: 91.0, attendanceCount: 62,
      attendanceRate: 62.0, dealAmount: 142000
    },
    normal: {
      cost: 31500, impressions: 738000, cpm: 42.68, clicks: 8856, ctr: 1.20,
      impressionUsers: 490000, clickUsers: 5880, formBookingRate: 12.5,
      formBookingCount: 82, formBookingCost: 384.15, targetConversions: 98,
      targetConversionCost: 321.43, leads: 78, cpl: 403.85,
      allocatedLeads: 70, allocationRate: 89.7, attendanceCount: 25,
      attendanceRate: 32.1, dealAmount: 72000
    }
  },
  {
    date: '2024-01-17',
    middleLibrary: {
      cost: 41000, impressions: 957000, cpm: 42.84, clicks: 11484, ctr: 1.20,
      impressionUsers: 630000, clickUsers: 7560, formBookingRate: 14.8,
      formBookingCount: 95, formBookingCost: 431.58, targetConversions: 115,
      targetConversionCost: 356.52, leads: 90, cpl: 455.56,
      allocatedLeads: 82, allocationRate: 91.1, attendanceCount: 50,
      attendanceRate: 55.6, dealAmount: 118000
    },
    normal: {
      cost: 32800, impressions: 769000, cpm: 42.65, clicks: 9228, ctr: 1.20,
      impressionUsers: 510000, clickUsers: 6120, formBookingRate: 13.2,
      formBookingCount: 88, formBookingCost: 372.73, targetConversions: 105,
      targetConversionCost: 312.38, leads: 85, cpl: 385.88,
      allocatedLeads: 77, allocationRate: 90.6, attendanceCount: 32,
      attendanceRate: 37.6, dealAmount: 75000
    }
  },
  {
    date: '2024-01-18',
    middleLibrary: {
      cost: 44500, impressions: 1038000, cpm: 42.87, clicks: 12456, ctr: 1.20,
      impressionUsers: 685000, clickUsers: 8220, formBookingRate: 15.8,
      formBookingCount: 110, formBookingCost: 404.55, targetConversions: 130,
      targetConversionCost: 342.31, leads: 105, cpl: 423.81,
      allocatedLeads: 95, allocationRate: 90.5, attendanceCount: 63,
      attendanceRate: 60.0, dealAmount: 135000
    },
    normal: {
      cost: 32200, impressions: 755000, cpm: 42.65, clicks: 9060, ctr: 1.20,
      impressionUsers: 502000, clickUsers: 6024, formBookingRate: 12.3,
      formBookingCount: 83, formBookingCost: 387.95, targetConversions: 102,
      targetConversionCost: 315.69, leads: 82, cpl: 392.68,
      allocatedLeads: 74, allocationRate: 90.2, attendanceCount: 28,
      attendanceRate: 34.1, dealAmount: 71000
    }
  },
  {
    date: '2024-01-19',
    middleLibrary: {
      cost: 43000, impressions: 1003000, cpm: 42.87, clicks: 12036, ctr: 1.20,
      impressionUsers: 662000, clickUsers: 7944, formBookingRate: 15.0,
      formBookingCount: 102, formBookingCost: 421.57, targetConversions: 122,
      targetConversionCost: 352.46, leads: 98, cpl: 438.78,
      allocatedLeads: 89, allocationRate: 90.8, attendanceCount: 58,
      attendanceRate: 59.2, dealAmount: 128000
    },
    normal: {
      cost: 31800, impressions: 745000, cpm: 42.68, clicks: 8940, ctr: 1.20,
      impressionUsers: 495000, clickUsers: 5940, formBookingRate: 12.6,
      formBookingCount: 84, formBookingCost: 378.57, targetConversions: 99,
      targetConversionCost: 321.21, leads: 79, cpl: 402.53,
      allocatedLeads: 71, allocationRate: 89.9, attendanceCount: 28,
      attendanceRate: 35.4, dealAmount: 69000
    }
  },
  {
    date: '2024-01-20',
    middleLibrary: {
      cost: 42500, impressions: 992000, cpm: 42.84, clicks: 11904, ctr: 1.20,
      impressionUsers: 655000, clickUsers: 7860, formBookingRate: 15.3,
      formBookingCount: 103, formBookingCost: 412.62, targetConversions: 120,
      targetConversionCost: 354.17, leads: 97, cpl: 438.14,
      allocatedLeads: 88, allocationRate: 90.7, attendanceCount: 59,
      attendanceRate: 60.8, dealAmount: 138000
    },
    normal: {
      cost: 32500, impressions: 762000, cpm: 42.65, clicks: 9144, ctr: 1.20,
      impressionUsers: 506000, clickUsers: 6072, formBookingRate: 12.9,
      formBookingCount: 87, formBookingCost: 373.56, targetConversions: 104,
      targetConversionCost: 312.50, leads: 84, cpl: 386.90,
      allocatedLeads: 76, allocationRate: 90.5, attendanceCount: 31,
      attendanceRate: 36.9, dealAmount: 74000
    }
  },
  {
    date: '2024-01-21',
    middleLibrary: {
      cost: 44000, impressions: 1026000, cpm: 42.88, clicks: 12312, ctr: 1.20,
      impressionUsers: 677000, clickUsers: 8124, formBookingRate: 15.6,
      formBookingCount: 108, formBookingCost: 407.41, targetConversions: 128,
      targetConversionCost: 343.75, leads: 104, cpl: 423.08,
      allocatedLeads: 94, allocationRate: 90.4, attendanceCount: 59,
      attendanceRate: 56.7, dealAmount: 132000
    },
    normal: {
      cost: 32000, impressions: 750000, cpm: 42.67, clicks: 9000, ctr: 1.20,
      impressionUsers: 500000, clickUsers: 6000, formBookingRate: 12.8,
      formBookingCount: 85, formBookingCost: 376.47, targetConversions: 100,
      targetConversionCost: 320.00, leads: 80, cpl: 400.00,
      allocatedLeads: 72, allocationRate: 90.0, attendanceCount: 28,
      attendanceRate: 35.0, dealAmount: 70000
    }
  }
]

// 项目分析数据接口（按项目）
export interface ProjectAnalysisData {
  projectName: '科技营销获客' | '思想领导力涨粉' | '老板云'
  cost: number // 花费
  impressions: number // 曝光次数
  cpm: number // 千次展现均价
  clicks: number // 点击次数
  ctr: number // 点击率
  impressionUsers?: number // 曝光人数（科技营销、老板云）
  clickUsers?: number // 点击人数（科技营销、老板云）
  formBookingRate?: number // 表单预约率（科技营销）
  formBookingCount?: number // 表单预约人数（科技营销）
  formBookingCost?: number // 表单预约成本（人数）（科技营销）
  targetConversions?: number // 目标转化量（科技营销、老板云）
  targetConversionCost?: number // 目标转化成本（科技营销、老板云）
  leads?: number // 线索量（科技营销）
  cpl?: number // 线索成本（科技营销）
  allocatedLeads?: number // 分配线索（科技营销）
  allocationRate?: number // 分配率（科技营销）
  attendanceCount?: number // 参会人次（科技营销）
  attendanceRate?: number // 参会率（科技营销）
  conversions?: number // 转化数（思想领导力）
  conversionCost?: number // 转化成本（思想领导力）
}

// 投放复盘分析数据接口
export interface ReplayAnalysisRecord {
  id: string
  date: string
  projectName: string
  channel: string
  cost: number
  impressions: number
  clicks: number
  ctr: number
  leads: number
  cpl: number
  attendanceRate: number
  conversionRate: number
  roi: number
  dataSource: '系统A' | '系统B'
  // 新增字段
  cpm?: number // 千次展现均价
  impressionUsers?: number // 曝光人数
  clickUsers?: number // 点击人数
  formBookingRate?: number // 表单预约率
  formBookingCount?: number // 表单预约人数
  formBookingCost?: number // 表单预约成本
  targetConversions?: number // 目标转化量
  targetConversionCost?: number // 目标转化成本
  allocatedLeads?: number // 分配线索
  allocationRate?: number // 分配率
  attendanceCount?: number // 参会人次
  conversions?: number // 转化数
  conversionCost?: number // 转化成本
  dealAmount?: number // 成交金额
}

// 投放复盘分析模拟数据（整合自系统A和系统B）
export const replayAnalysisData: ReplayAnalysisRecord[] = [
  {
    id: 'R001',
    date: '2024-01-15',
    projectName: '科技营销获客',
    channel: '巨量引擎',
    cost: 12500,
    impressions: 285000,
    clicks: 3420,
    ctr: 1.20,
    leads: 38,
    cpl: 328.95,
    attendanceRate: 42.1,
    conversionRate: 4.2,
    roi: 2.8,
    dataSource: '系统A',
    cpm: 43.86,
    impressionUsers: 190000,
    clickUsers: 2280,
    formBookingRate: 12.5,
    formBookingCount: 38,
    formBookingCost: 328.95,
    targetConversions: 40,
    targetConversionCost: 312.50,
    allocatedLeads: 34,
    allocationRate: 89.5,
    attendanceCount: 16,
    conversions: 1.6,
    conversionCost: 7812.50,
    dealAmount: 35000
  },
  {
    id: 'R002',
    date: '2024-01-15',
    projectName: '思想领导力涨粉',
    channel: '腾讯广点通',
    cost: 9800,
    impressions: 195000,
    clicks: 2340,
    ctr: 1.20,
    leads: 28,
    cpl: 350.00,
    attendanceRate: 50.0,
    conversionRate: 5.5,
    roi: 3.2,
    dataSource: '系统B',
    cpm: 50.26,
    impressionUsers: 130000,
    clickUsers: 1560,
    formBookingRate: 13.2,
    formBookingCount: 28,
    formBookingCost: 350.00,
    targetConversions: 30,
    targetConversionCost: 326.67,
    conversions: 128,
    conversionCost: 76.56
  },
  {
    id: 'R003',
    date: '2024-01-16',
    projectName: '科技营销获客',
    channel: '巨量引擎',
    cost: 13800,
    impressions: 312000,
    clicks: 3744,
    ctr: 1.20,
    leads: 42,
    cpl: 328.57,
    attendanceRate: 40.5,
    conversionRate: 4.0,
    roi: 2.6,
    dataSource: '系统A'
  },
  {
    id: 'R004',
    date: '2024-01-16',
    projectName: '老板云',
    channel: '百度信息流',
    cost: 11200,
    impressions: 245000,
    clicks: 2940,
    ctr: 1.20,
    leads: 35,
    cpl: 320.00,
    attendanceRate: 45.7,
    conversionRate: 4.8,
    roi: 3.0,
    dataSource: '系统A'
  },
  {
    id: 'R005',
    date: '2024-01-17',
    projectName: '思想领导力涨粉',
    channel: '腾讯广点通',
    cost: 10500,
    impressions: 210000,
    clicks: 2520,
    ctr: 1.20,
    leads: 30,
    cpl: 350.00,
    attendanceRate: 48.3,
    conversionRate: 5.2,
    roi: 3.1,
    dataSource: '系统B'
  },
  {
    id: 'R006',
    date: '2024-01-17',
    projectName: '科技营销获客',
    channel: '巨量引擎',
    cost: 13200,
    impressions: 298000,
    clicks: 3576,
    ctr: 1.20,
    leads: 40,
    cpl: 330.00,
    attendanceRate: 41.2,
    conversionRate: 4.1,
    roi: 2.7,
    dataSource: '系统A'
  },
  {
    id: 'R007',
    date: '2024-01-18',
    projectName: '老板云',
    channel: '百度信息流',
    cost: 11800,
    impressions: 258000,
    clicks: 3096,
    ctr: 1.20,
    leads: 37,
    cpl: 318.92,
    attendanceRate: 43.2,
    conversionRate: 4.5,
    roi: 2.9,
    dataSource: '系统A'
  },
  {
    id: 'R008',
    date: '2024-01-18',
    projectName: '思想领导力涨粉',
    channel: '腾讯广点通',
    cost: 10200,
    impressions: 205000,
    clicks: 2460,
    ctr: 1.20,
    leads: 29,
    cpl: 351.72,
    attendanceRate: 51.7,
    conversionRate: 5.8,
    roi: 3.4,
    dataSource: '系统B'
  },
  {
    id: 'R009',
    date: '2024-01-19',
    projectName: '科技营销获客',
    channel: '巨量引擎',
    cost: 14200,
    impressions: 325000,
    clicks: 3900,
    ctr: 1.20,
    leads: 45,
    cpl: 315.56,
    attendanceRate: 38.9,
    conversionRate: 3.8,
    roi: 2.5,
    dataSource: '系统A'
  },
  {
    id: 'R010',
    date: '2024-01-19',
    projectName: '老板云',
    channel: '百度信息流',
    cost: 10800,
    impressions: 235000,
    clicks: 2820,
    ctr: 1.20,
    leads: 33,
    cpl: 327.27,
    attendanceRate: 42.4,
    conversionRate: 4.3,
    roi: 2.8,
    dataSource: '系统A'
  },
  {
    id: 'R011',
    date: '2024-01-20',
    projectName: '思想领导力涨粉',
    channel: '腾讯广点通',
    cost: 11000,
    impressions: 220000,
    clicks: 2640,
    ctr: 1.20,
    leads: 31,
    cpl: 354.84,
    attendanceRate: 48.4,
    conversionRate: 5.0,
    roi: 3.0,
    dataSource: '系统B'
  },
  {
    id: 'R012',
    date: '2024-01-20',
    projectName: '科技营销获客',
    channel: '巨量引擎',
    cost: 13500,
    impressions: 305000,
    clicks: 3660,
    ctr: 1.20,
    leads: 41,
    cpl: 329.27,
    attendanceRate: 39.0,
    conversionRate: 3.9,
    roi: 2.6,
    dataSource: '系统A'
  },
  {
    id: 'R013',
    date: '2024-01-21',
    projectName: '老板云',
    channel: '百度信息流',
    cost: 11500,
    impressions: 250000,
    clicks: 3000,
    ctr: 1.20,
    leads: 36,
    cpl: 319.44,
    attendanceRate: 44.4,
    conversionRate: 4.6,
    roi: 2.9,
    dataSource: '系统A'
  },
  {
    id: 'R014',
    date: '2024-01-21',
    projectName: '思想领导力涨粉',
    channel: '腾讯广点通',
    cost: 10400,
    impressions: 208000,
    clicks: 2496,
    ctr: 1.20,
    leads: 30,
    cpl: 346.67,
    attendanceRate: 50.0,
    conversionRate: 5.5,
    roi: 3.3,
    dataSource: '系统B'
  },
  {
    id: 'R015',
    date: '2024-01-22',
    projectName: '科技营销获客',
    channel: '巨量引擎',
    cost: 14000,
    impressions: 320000,
    clicks: 3840,
    ctr: 1.20,
    leads: 44,
    cpl: 318.18,
    attendanceRate: 40.9,
    conversionRate: 4.0,
    roi: 2.7,
    dataSource: '系统A'
  },
  {
    id: 'R016',
    date: '2024-01-22',
    projectName: '老板云',
    channel: '百度信息流',
    cost: 12000,
    impressions: 262000,
    clicks: 3144,
    ctr: 1.20,
    leads: 38,
    cpl: 315.79,
    attendanceRate: 42.1,
    conversionRate: 4.2,
    roi: 2.8,
    dataSource: '系统A'
  },
  {
    id: 'R017',
    date: '2024-01-23',
    projectName: '思想领导力涨粉',
    channel: '腾讯广点通',
    cost: 10700,
    impressions: 214000,
    clicks: 2568,
    ctr: 1.20,
    leads: 31,
    cpl: 345.16,
    attendanceRate: 48.4,
    conversionRate: 5.0,
    roi: 3.1,
    dataSource: '系统B'
  },
  {
    id: 'R018',
    date: '2024-01-23',
    projectName: '科技营销获客',
    channel: '巨量引擎',
    cost: 13700,
    impressions: 310000,
    clicks: 3720,
    ctr: 1.20,
    leads: 43,
    cpl: 318.60,
    attendanceRate: 39.5,
    conversionRate: 3.9,
    roi: 2.6,
    dataSource: '系统A'
  },
  {
    id: 'R019',
    date: '2024-01-24',
    projectName: '老板云',
    channel: '百度信息流',
    cost: 11300,
    impressions: 248000,
    clicks: 2976,
    ctr: 1.20,
    leads: 35,
    cpl: 322.86,
    attendanceRate: 45.7,
    conversionRate: 4.8,
    roi: 3.0,
    dataSource: '系统A'
  },
  {
    id: 'R020',
    date: '2024-01-24',
    projectName: '思想领导力涨粉',
    channel: '腾讯广点通',
    cost: 10900,
    impressions: 218000,
    clicks: 2616,
    ctr: 1.20,
    leads: 32,
    cpl: 340.63,
    attendanceRate: 50.0,
    conversionRate: 5.5,
    roi: 3.2,
    dataSource: '系统B'
  }
]

