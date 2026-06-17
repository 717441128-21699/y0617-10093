
import {
  User,
  Exhibition,
  Booth,
  Product,
  CardExchange,
  SampleRequest,
  LiveSession,
  LiveAppointment,
  Review,
} from '../types';

export const mockUsers: User[] = [
  {
    id: 'org-1',
    email: 'organizer@example.com',
    name: '展会主办方',
    role: 'organizer',
    phone: '13800138001',
    company: '国际展览集团',
    position: '展会总监',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=organizer',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'exh-1',
    email: 'exhibitor1@example.com',
    name: '张伟',
    role: 'exhibitor',
    phone: '13900139001',
    company: '创新科技有限公司',
    position: '市场总监',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=exhibitor1',
    createdAt: '2024-01-05T00:00:00Z',
  },
  {
    id: 'exh-2',
    email: 'exhibitor2@example.com',
    name: '李娜',
    role: 'exhibitor',
    phone: '13900139002',
    company: '未来智造股份有限公司',
    position: '销售经理',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=exhibitor2',
    createdAt: '2024-01-08T00:00:00Z',
  },
  {
    id: 'exh-3',
    email: 'exhibitor3@example.com',
    name: '王强',
    role: 'exhibitor',
    phone: '13900139003',
    company: '智慧生活科技',
    position: 'CEO',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=exhibitor3',
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'vis-1',
    email: 'visitor1@example.com',
    name: '陈明',
    role: 'visitor',
    phone: '13700137001',
    company: '采购贸易公司',
    position: '采购经理',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=visitor1',
    bio: '专注于智能家居产品采购，寻找优质供应商。',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'vis-2',
    email: 'visitor2@example.com',
    name: '刘芳',
    role: 'visitor',
    phone: '13700137002',
    company: '电商平台',
    position: '选品总监',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=visitor2',
    bio: '电商平台选品负责人，关注消费电子和智能家居品类。',
    createdAt: '2024-01-18T00:00:00Z',
  },
];

export const mockExhibitions: Exhibition[] = [
  {
    id: 'exb-1',
    title: '2024国际智能家居博览会',
    theme: '智慧生活，连接未来',
    description:
      '汇聚全球顶尖智能家居品牌，展示最新智能产品与技术解决方案。涵盖智能家电、智能安防、智能照明、智能健康等多个领域。',
    coverImage:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
    startTime: '2024-12-01T09:00:00Z',
    endTime: '2024-12-05T18:00:00Z',
    organizerId: 'org-1',
    threshold: '需具备企业资质，产品需通过相关认证',
    status: 'ongoing',
    visitorCount: 12580,
    boothClickCount: 45620,
    cardExchangeCount: 3420,
    category: '智能家居',
    location: '线上虚拟展厅',
    createdAt: '2024-06-01T00:00:00Z',
  },
  {
    id: 'exb-2',
    title: '2024新能源汽车技术展',
    theme: '绿色出行，驱动未来',
    description:
      '聚焦新能源汽车产业链，展示整车、电池、电机、电控等核心技术和产品。',
    coverImage:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&h=600&fit=crop',
    startTime: '2024-11-15T09:00:00Z',
    endTime: '2024-11-18T18:00:00Z',
    organizerId: 'org-1',
    threshold: '行业相关企业，具备一定规模和资质',
    status: 'ended',
    visitorCount: 8920,
    boothClickCount: 32100,
    cardExchangeCount: 2150,
    category: '新能源',
    location: '线上虚拟展厅',
    createdAt: '2024-05-01T00:00:00Z',
  },
  {
    id: 'exb-3',
    title: '2025春季服装服饰博览会',
    theme: '时尚潮涌，衣见倾心',
    description:
      '汇集国内外知名服装品牌，展示最新春夏流行趋势和设计理念。',
    coverImage:
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=600&fit=crop',
    startTime: '2025-03-10T09:00:00Z',
    endTime: '2025-03-15T18:00:00Z',
    organizerId: 'org-1',
    threshold: '服装服饰相关企业，自主品牌或授权代理',
    status: 'upcoming',
    visitorCount: 0,
    boothClickCount: 0,
    cardExchangeCount: 0,
    category: '服装服饰',
    location: '线上虚拟展厅',
    createdAt: '2024-10-01T00:00:00Z',
  },
  {
    id: 'exb-4',
    title: '2025人工智能产业大会',
    theme: 'AI赋能，智创未来',
    description:
      '探索人工智能技术前沿，展示AI在各行业的应用案例和解决方案。',
    coverImage:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop',
    startTime: '2025-04-20T09:00:00Z',
    endTime: '2025-04-23T18:00:00Z',
    organizerId: 'org-1',
    threshold: 'AI相关企业，拥有核心技术或产品',
    status: 'upcoming',
    visitorCount: 0,
    boothClickCount: 0,
    cardExchangeCount: 0,
    category: '人工智能',
    location: '线上虚拟展厅',
    createdAt: '2024-11-01T00:00:00Z',
  },
];

export const mockBooths: Booth[] = [
  {
    id: 'booth-1',
    exhibitionId: 'exb-1',
    exhibitorId: 'exh-1',
    boothNumber: 'A01',
    companyName: '创新科技有限公司',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=innovation',
    banner:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=300&fit=crop',
    description:
      '创新科技致力于智能家居产品研发，专注于为用户提供便捷、智能、安全的家居生活体验。公司拥有多项核心专利技术，产品远销海内外。',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    contactEmail: 'contact@innovation-tech.com',
    contactPhone: '400-888-0001',
    website: 'https://www.innovation-tech.com',
    industry: '智能家居',
    visitCount: 2340,
    productViewCount: 8920,
    status: 'approved',
    createdAt: '2024-06-10T00:00:00Z',
  },
  {
    id: 'booth-2',
    exhibitionId: 'exb-1',
    exhibitorId: 'exh-2',
    boothNumber: 'A02',
    companyName: '未来智造股份有限公司',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=future',
    banner:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=300&fit=crop',
    description:
      '未来智造是一家专注于智能制造和物联网技术的高科技企业，致力于为传统制造业提供数字化转型解决方案。',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    contactEmail: 'info@futuremfg.com',
    contactPhone: '400-888-0002',
    website: 'https://www.futuremfg.com',
    industry: '智能制造',
    visitCount: 1890,
    productViewCount: 6540,
    status: 'approved',
    createdAt: '2024-06-12T00:00:00Z',
  },
  {
    id: 'booth-3',
    exhibitionId: 'exb-1',
    exhibitorId: 'exh-3',
    boothNumber: 'B01',
    companyName: '智慧生活科技',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=smartlife',
    banner:
      'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&h=300&fit=crop',
    description:
      '智慧生活科技专注于智能穿戴设备和健康监测产品，用科技守护您和家人的健康。',
    contactEmail: 'hello@smartlife.com',
    contactPhone: '400-888-0003',
    website: 'https://www.smartlife.com',
    industry: '智能穿戴',
    visitCount: 3120,
    productViewCount: 10280,
    status: 'approved',
    createdAt: '2024-06-15T00:00:00Z',
  },
];

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    boothId: 'booth-1',
    name: '智能音箱 Pro',
    description:
      '搭载最新语音助手，支持智能家居控制、音乐播放、日程管理等功能。音质卓越，外观时尚。',
    images: [
      'https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&h=600&fit=crop',
    ],
    price: '￥599',
    category: '智能音箱',
    hasSample: true,
    sampleFormFields: [
      { name: 'name', type: 'text', label: '姓名', required: true },
      { name: 'phone', type: 'text', label: '手机号', required: true },
      { name: 'address', type: 'textarea', label: '收货地址', required: true },
      {
        name: 'purpose',
        type: 'select',
        label: '申请用途',
        required: true,
        options: ['产品测评', '采购参考', '个人使用', '其他'],
      },
    ],
    viewCount: 2340,
    createdAt: '2024-06-10T00:00:00Z',
  },
  {
    id: 'prod-2',
    boothId: 'booth-1',
    name: '智能门锁 S1',
    description:
      '支持指纹、密码、NFC、手机App多种开锁方式，C级锁芯，安全可靠。支持远程授权开锁。',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop',
    ],
    price: '￥1299',
    category: '智能安防',
    hasSample: true,
    viewCount: 1890,
    createdAt: '2024-06-10T00:00:00Z',
  },
  {
    id: 'prod-3',
    boothId: 'booth-1',
    name: '智能灯泡套装',
    description:
      '1600万色可调色温，支持语音控制和场景模式，节能省电，安装简单。',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
    ],
    price: '￥199',
    category: '智能照明',
    hasSample: false,
    viewCount: 1560,
    createdAt: '2024-06-10T00:00:00Z',
  },
  {
    id: 'prod-4',
    boothId: 'booth-2',
    name: '工业机器人手臂',
    description:
      '六轴工业机器人，负载10kg，重复定位精度±0.02mm，适用于搬运、焊接、装配等场景。',
    images: [
      'https://images.unsplash.com/photo-1565514020179-026b92bba375?w=600&h=600&fit=crop',
    ],
    price: '￥89,999',
    category: '工业机器人',
    hasSample: false,
    viewCount: 980,
    createdAt: '2024-06-12T00:00:00Z',
  },
  {
    id: 'prod-5',
    boothId: 'booth-2',
    name: '智能传感器模块',
    description:
      '多功能环境传感器，可监测温湿度、PM2.5、CO2等指标，支持多种通信协议。',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=600&fit=crop',
    ],
    price: '￥299',
    category: '传感器',
    hasSample: true,
    viewCount: 1230,
    createdAt: '2024-06-12T00:00:00Z',
  },
  {
    id: 'prod-6',
    boothId: 'booth-3',
    name: '智能手环 Fit',
    description:
      '心率监测、血氧检测、睡眠分析、50米防水。14天超长续航。',
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=600&fit=crop',
    ],
    price: '￥249',
    category: '智能穿戴',
    hasSample: true,
    sampleFormFields: [
      { name: 'name', type: 'text', label: '姓名', required: true },
      { name: 'phone', type: 'text', label: '联系电话', required: true },
      { name: 'company', type: 'text', label: '公司名称', required: false },
    ],
    viewCount: 3450,
    createdAt: '2024-06-15T00:00:00Z',
  },
  {
    id: 'prod-7',
    boothId: 'booth-3',
    name: '智能手表 Watch Pro',
    description:
      'AMOLED高清屏幕，独立GPS，支持100+运动模式。专业健康监测，蓝牙通话。',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
    ],
    price: '￥1599',
    category: '智能穿戴',
    hasSample: false,
    viewCount: 2890,
    createdAt: '2024-06-15T00:00:00Z',
  },
  {
    id: 'prod-8',
    boothId: 'booth-3',
    name: '智能体脂秤',
    description:
      '精准测量体脂率、肌肉量、基础代谢等12项身体数据。App同步分析。',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop',
    ],
    price: '￥129',
    category: '健康监测',
    hasSample: true,
    viewCount: 1980,
    createdAt: '2024-06-15T00:00:00Z',
  },
];

export const mockCardExchanges: CardExchange[] = [
  {
    id: 'ce-1',
    fromUserId: 'vis-1',
    toUserId: 'exh-1',
    boothId: 'booth-1',
    status: 'accepted',
    message: '您好，我是采购贸易公司的陈明，对贵司的智能音箱很感兴趣，希望进一步沟通。',
    createdAt: '2024-12-02T10:30:00Z',
    respondedAt: '2024-12-02T11:15:00Z',
  },
  {
    id: 'ce-2',
    fromUserId: 'vis-2',
    toUserId: 'exh-1',
    boothId: 'booth-1',
    status: 'pending',
    message: '电商平台选品，想了解产品代理合作事宜。',
    createdAt: '2024-12-03T09:20:00Z',
  },
  {
    id: 'ce-3',
    fromUserId: 'vis-1',
    toUserId: 'exh-3',
    boothId: 'booth-3',
    status: 'accepted',
    message: '关注健康类产品，希望合作。',
    createdAt: '2024-12-01T14:00:00Z',
    respondedAt: '2024-12-01T15:30:00Z',
  },
];

export const mockSampleRequests: SampleRequest[] = [
  {
    id: 'sr-1',
    productId: 'prod-1',
    boothId: 'booth-1',
    visitorId: 'vis-1',
    formData: {
      name: '陈明',
      phone: '13700137001',
      address: '北京市朝阳区xxx路xxx号',
      purpose: '采购参考',
    },
    status: 'processing',
    createdAt: '2024-12-02T14:30:00Z',
  },
  {
    id: 'sr-2',
    productId: 'prod-2',
    boothId: 'booth-1',
    visitorId: 'vis-2',
    formData: {},
    status: 'pending',
    createdAt: '2024-12-03T10:15:00Z',
  },
  {
    id: 'sr-3',
    productId: 'prod-6',
    boothId: 'booth-3',
    visitorId: 'vis-1',
    formData: {
      name: '陈明',
      phone: '13700137001',
      company: '采购贸易公司',
    },
    status: 'shipped',
    remark: '已安排顺丰发货，运单号：SF1234567890',
    createdAt: '2024-12-01T16:00:00Z',
  },
];

export const mockLiveSessions: LiveSession[] = [
  {
    id: 'live-1',
    exhibitionId: 'exb-1',
    title: '智能家居发展趋势与市场机遇',
    speaker: '李明 教授',
    description:
      '深度分析智能家居行业发展现状，展望未来发展趋势，探讨企业如何把握市场机遇。',
    startTime: '2024-12-02T14:00:00Z',
    endTime: '2024-12-02T16:00:00Z',
    coverImage:
      'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&h=400&fit=crop',
    appointmentCount: 1250,
    status: 'ended',
    createdAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'live-2',
    exhibitionId: 'exb-1',
    title: '智能安防技术创新与应用',
    speaker: '王博士',
    description:
      '分享智能安防领域最新技术突破，包括AI人脸识别、行为分析、边缘计算等前沿应用。',
    startTime: '2024-12-04T10:00:00Z',
    endTime: '2024-12-04T12:00:00Z',
    coverImage:
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&h=400&fit=crop',
    appointmentCount: 890,
    status: 'scheduled',
    createdAt: '2024-11-05T00:00:00Z',
  },
  {
    id: 'live-3',
    exhibitionId: 'exb-1',
    title: '新品发布会：创新科技2025旗舰产品',
    speaker: '张伟 总监',
    description:
      '创新科技年度旗舰新品首发，揭秘最新技术突破和产品亮点。',
    startTime: '2024-12-03T15:00:00Z',
    endTime: '2024-12-03T17:00:00Z',
    coverImage:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=400&fit=crop',
    appointmentCount: 2100,
    status: 'ongoing',
    createdAt: '2024-11-10T00:00:00Z',
  },
];

export const mockLiveAppointments: LiveAppointment[] = [
  {
    id: 'la-1',
    sessionId: 'live-2',
    userId: 'vis-1',
    reminded: false,
    createdAt: '2024-11-20T00:00:00Z',
  },
  {
    id: 'la-2',
    sessionId: 'live-3',
    userId: 'vis-1',
    reminded: true,
    createdAt: '2024-11-25T00:00:00Z',
  },
];

export const mockReviews: Review[] = [
  {
    id: 'rev-1',
    boothId: 'booth-1',
    visitorId: 'vis-1',
    exhibitionId: 'exb-2',
    rating: 5,
    content: '产品质量很好，工作人员专业耐心，展会体验很棒！期待下次合作。',
    response: '感谢您的认可，期待与您的进一步合作！',
    createdAt: '2024-11-20T00:00:00Z',
  },
  {
    id: 'rev-2',
    boothId: 'booth-2',
    visitorId: 'vis-2',
    exhibitionId: 'exb-2',
    rating: 4,
    content: '产品很有竞争力，希望能提供更多样品选择。',
    createdAt: '2024-11-22T00:00:00Z',
  },
];

export const mockDailyVisitData = [
  { date: '12-01', visits: 3200 },
  { date: '12-02', visits: 4500 },
  { date: '12-03', visits: 3800 },
  { date: '12-04', visits: 2900 },
  { date: '12-05', visits: 1800 },
];

export const mockBoothRankingData = [
  { name: '智慧生活科技', visits: 3120 },
  { name: '创新科技', visits: 2340 },
  { name: '未来智造', visits: 1890 },
];
