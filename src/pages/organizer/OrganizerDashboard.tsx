
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Store,
  IdCard,
  TrendingUp,
  Calendar,
  Eye,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Play,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAppStore } from '../../store/useAppStore';

export default function OrganizerDashboard() {
  const { currentUser, exhibitions, booths, cardExchanges, liveSessions, users } =
    useAppStore();

  const organizerExhibitions = useMemo(
    () => exhibitions.filter((e) => e.organizerId === currentUser?.id),
    [exhibitions, currentUser]
  );

  const stats = useMemo(() => {
    const totalVisitors = organizerExhibitions.reduce(
      (sum, e) => sum + e.visitorCount,
      0
    );
    const totalBoothClicks = organizerExhibitions.reduce(
      (sum, e) => sum + e.boothClickCount,
      0
    );
    const totalCardExchanges = organizerExhibitions.reduce(
      (sum, e) => sum + e.cardExchangeCount,
      0
    );
    const approvedBooths = booths.filter(
      (b) =>
        organizerExhibitions.some((e) => e.id === b.exhibitionId) &&
        b.status === 'approved'
    ).length;

    return {
      totalVisitors,
      totalBoothClicks,
      totalCardExchanges,
      approvedBooths,
    };
  }, [organizerExhibitions, booths]);

  const visitTrendData = [
    { date: '周一', visits: 2400, booths: 800 },
    { date: '周二', visits: 1398, booths: 600 },
    { date: '周三', visits: 3800, booths: 1200 },
    { date: '周四', visits: 3908, booths: 1400 },
    { date: '周五', visits: 4800, booths: 1600 },
    { date: '周六', visits: 3800, booths: 1200 },
    { date: '周日', visits: 4300, booths: 1500 },
  ];

  const categoryData = [
    { name: '智能家居', value: 35 },
    { name: '智能制造', value: 25 },
    { name: '新能源', value: 20 },
    { name: '服装服饰', value: 12 },
    { name: '其他', value: 8 },
  ];

  const COLORS = ['#2e5fff', '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe'];

  const recentBooths = booths
    .filter(
      (b) =>
        organizerExhibitions.some((e) => e.id === b.exhibitionId) &&
        b.status === 'pending'
    )
    .slice(0, 5);

  const ongoingLive = liveSessions.filter(
    (s) =>
      organizerExhibitions.some((e) => e.id === s.exhibitionId) &&
      s.status === 'ongoing'
  );

  const statCards = [
    {
      label: '总访客数',
      value: stats.totalVisitors.toLocaleString(),
      icon: Users,
      color: 'bg-blue-50 text-blue-600',
      trend: '+12.5%',
      trendUp: true,
    },
    {
      label: '摊位点击量',
      value: stats.totalBoothClicks.toLocaleString(),
      icon: Eye,
      color: 'bg-green-50 text-green-600',
      trend: '+8.2%',
      trendUp: true,
    },
    {
      label: '名片交换量',
      value: stats.totalCardExchanges.toLocaleString(),
      icon: IdCard,
      color: 'bg-purple-50 text-purple-600',
      trend: '+15.3%',
      trendUp: true,
    },
    {
      label: '参展商数',
      value: stats.approvedBooths.toString(),
      icon: Store,
      color: 'bg-orange-50 text-orange-600',
      trend: '+3 家',
      trendUp: true,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <h1 className="text-2xl font-bold mb-2">
            欢迎回来，{currentUser?.name}
          </h1>
          <p className="text-white/80 mb-4">
            您已主办 {organizerExhibitions.length} 场展会，继续加油！
          </p>
          <div className="flex gap-3">
            <Link
              to="/organizer/exhibitions"
              className="btn bg-white text-primary-600 hover:bg-gray-100"
            >
              管理展会
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={stat.label}
            className="card p-5 animate-fade-in-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div
                className={`flex items-center space-x-1 text-xs font-medium ${
                  stat.trendUp ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {stat.trendUp ? (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                ) : (
                  <TrendingUp className="w-3.5 h-3.5" />
                )}
                <span>{stat.trend}</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">访客趋势</h3>
            <select className="input py-1.5 text-sm w-32">
              <option>近7天</option>
              <option>近30天</option>
              <option>近90天</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={visitTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                }}
              />
              <Line
                type="monotone"
                dataKey="visits"
                name="访客数"
                stroke="#2e5fff"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="booths"
                name="摊位点击"
                stroke="#d4af37"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-bold text-gray-900 mb-4">行业分布</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryData.slice(0, 4).map((item, index) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="text-xs text-gray-600">
                  {item.name} {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Booth Approvals */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-accent-500" />
              <h3 className="font-bold text-gray-900">待审核摊位</h3>
              {recentBooths.length > 0 && (
                <span className="badge-danger">{recentBooths.length}</span>
              )}
            </div>
            <Link
              to="/organizer/exhibitions"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              查看全部
            </Link>
          </div>

          {recentBooths.length === 0 ? (
            <div className="text-center py-8">
              <Store className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">暂无待审核摊位</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentBooths.map((booth) => {
                const exhibition = exhibitions.find((e) => e.id === booth.exhibitionId);
                return (
                  <div
                    key={booth.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-white overflow-hidden">
                        <img
                          src={booth.logo}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">
                          {booth.companyName}
                        </p>
                        <p className="text-xs text-gray-500">{exhibition?.title}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-xs px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                        通过
                      </button>
                      <button className="text-xs px-3 py-1 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition-colors">
                        拒绝
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Live Sessions */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-2">
              <Play className="w-5 h-5 text-red-500" />
              <h3 className="font-bold text-gray-900">直播动态</h3>
            </div>
            <Link
              to="/organizer/live"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              管理直播
            </Link>
          </div>

          <div className="space-y-3">
            {ongoingLive.length > 0 &&
              ongoingLive.slice(0, 1).map((session) => (
                <div
                  key={session.id}
                  className="p-4 bg-red-50 rounded-lg border border-red-100"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-xs font-medium text-red-600">直播中</span>
                  </div>
                  <p className="font-medium text-gray-900 mb-1">{session.title}</p>
                  <p className="text-xs text-gray-500">
                    主讲：{session.speaker} · {session.appointmentCount}人观看
                  </p>
                </div>
              ))}

            {liveSessions
              .filter((s) => s.status === 'scheduled')
              .slice(0, 3)
              .map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                      <Play className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm line-clamp-1">
                        {session.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(session.startTime).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">
                    {session.appointmentCount}人预约
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Exhibition List */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-gray-900">我的展会</h3>
          <Link
            to="/organizer/exhibitions"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            查看全部 →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {organizerExhibitions.slice(0, 3).map((exhibition) => (
            <Link
              key={exhibition.id}
              to={`/organizer/exhibitions/${exhibition.id}`}
              className="group overflow-hidden rounded-xl border border-gray-200 hover:shadow-lg transition-all"
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={exhibition.coverImage}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className={`badge ${
                    exhibition.status === 'ongoing'
                      ? 'bg-green-500 text-white'
                      : exhibition.status === 'upcoming'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-500 text-white'
                  }`}>
                    {exhibition.status === 'ongoing' && '进行中'}
                    {exhibition.status === 'upcoming' && '即将开始'}
                    {exhibition.status === 'ended' && '已结束'}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-medium text-gray-900 mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">
                  {exhibition.title}
                </h4>
                <div className="flex items-center space-x-3 text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(exhibition.startTime).toLocaleDateString()}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>{exhibition.visitorCount.toLocaleString()}</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
