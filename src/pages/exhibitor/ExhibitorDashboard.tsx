
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Package,
  IdCard,
  FileText,
  TrendingUp,
  ArrowUpRight,
  Store,
  Star,
  Calendar,
  MessageSquare,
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
} from 'recharts';
import { useAppStore } from '../../store/useAppStore';

export default function ExhibitorDashboard() {
  const { currentUser, booths, products, cardExchanges, sampleRequests, reviews } =
    useAppStore();

  const myBooths = useMemo(
    () => booths.filter((b) => b.exhibitorId === currentUser?.id),
    [booths, currentUser]
  );

  const myProducts = useMemo(
    () => products.filter((p) => myBooths.some((b) => b.id === p.boothId)),
    [products, myBooths]
  );

  const myCardExchanges = useMemo(
    () =>
      cardExchanges.filter((c) =>
        myBooths.some(
          (b) => c.boothId === b.id && c.toUserId === currentUser?.id
        )
      ),
    [cardExchanges, myBooths, currentUser]
  );

  const mySampleRequests = useMemo(
    () =>
      sampleRequests.filter((r) =>
        myBooths.some((b) => b.id === r.boothId)
      ),
    [sampleRequests, myBooths]
  );

  const myReviews = useMemo(
    () => reviews.filter((r) => myBooths.some((b) => b.id === r.boothId)),
    [reviews, myBooths]
  );

  const totalVisits = myBooths.reduce((sum, b) => sum + b.visitCount, 0);
  const totalProductViews = myBooths.reduce((sum, b) => sum + b.productViewCount, 0);
  const pendingCards = myCardExchanges.filter((c) => c.status === 'pending').length;
  const pendingSamples = mySampleRequests.filter((r) => r.status === 'pending').length;

  const visitTrendData = [
    { date: '周一', visits: 320 },
    { date: '周二', visits: 450 },
    { date: '周三', visits: 380 },
    { date: '周四', visits: 520 },
    { date: '周五', visits: 680 },
    { date: '周六', visits: 450 },
    { date: '周日', visits: 390 },
  ];

  const productData = myProducts
    .slice(0, 5)
    .map((p) => ({ name: p.name.slice(0, 6), views: p.viewCount }));

  const statCards = [
    {
      label: '摊位访问量',
      value: totalVisits.toLocaleString(),
      icon: Eye,
      color: 'bg-blue-50 text-blue-600',
      trend: '+12.5%',
      trendUp: true,
    },
    {
      label: '产品浏览量',
      value: totalProductViews.toLocaleString(),
      icon: Package,
      color: 'bg-green-50 text-green-600',
      trend: '+8.2%',
      trendUp: true,
    },
    {
      label: '名片请求',
      value: myCardExchanges.length.toString(),
      icon: IdCard,
      color: 'bg-purple-50 text-purple-600',
      trend: `+${pendingCards} 待处理`,
      trendUp: true,
    },
    {
      label: '样品申请',
      value: mySampleRequests.length.toString(),
      icon: FileText,
      color: 'bg-orange-50 text-orange-600',
      trend: `+${pendingSamples} 待处理`,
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
            您好，{currentUser?.name}
          </h1>
          <p className="text-white/80 mb-4">
            您已入驻 {myBooths.length} 个展会，继续加油！
          </p>
          {myBooths.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {myBooths.slice(0, 3).map((booth) => (
                <Link
                  key={booth.id}
                  to={`/booth/${booth.id}`}
                  className="px-3 py-1.5 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors"
                >
                  {booth.companyName}
                </Link>
              ))}
            </div>
          )}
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
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{stat.trend}</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">访问趋势</h3>
            <select className="input py-1.5 text-sm w-28">
              <option>近7天</option>
              <option>近30天</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={240}>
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
                name="访问量"
                stroke="#2e5fff"
                strokeWidth={2}
                fill="url(#colorVisits)"
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2e5fff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2e5fff" stopOpacity={0} />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-bold text-gray-900 mb-6">热门产品 TOP5</h3>
          {myProducts.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">暂无产品数据</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={productData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={12} width={60} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                />
                <Bar dataKey="views" name="浏览量" fill="#d4af37" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Cards */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-primary-600" />
              <h3 className="font-bold text-gray-900">待处理名片</h3>
              {pendingCards > 0 && <span className="badge-danger">{pendingCards}</span>}
            </div>
            <Link
              to="/exhibitor/cards"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              查看全部
            </Link>
          </div>

          {myCardExchanges.filter((c) => c.status === 'pending').length === 0 ? (
            <div className="text-center py-6">
              <IdCard className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">暂无待处理名片</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myCardExchanges
                .filter((c) => c.status === 'pending')
                .slice(0, 3)
                .map((exchange) => {
                  const fromUser = useAppStore.getState().users.find(
                    (u) => u.id === exchange.fromUserId
                  );
                  return (
                    <div
                      key={exchange.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-primary-100 overflow-hidden">
                          {fromUser?.avatar ? (
                            <img src={fromUser.avatar} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-primary-600 text-sm">
                              {fromUser?.name?.[0]}
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">
                            {fromUser?.name}
                          </p>
                          <p className="text-xs text-gray-500 line-clamp-1">
                            {exchange.message || '想交换名片'}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-xs px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                          接受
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

        {/* Sample Requests */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-accent-500" />
              <h3 className="font-bold text-gray-900">样品申请</h3>
              {pendingSamples > 0 && <span className="badge-warning">{pendingSamples}</span>}
            </div>
            <Link
              to="/exhibitor/samples"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              查看全部
            </Link>
          </div>

          {mySampleRequests.length === 0 ? (
            <div className="text-center py-6">
              <FileText className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">暂无样品申请</p>
            </div>
          ) : (
            <div className="space-y-3">
              {mySampleRequests.slice(0, 3).map((request) => {
                const product = myProducts.find((p) => p.id === request.productId);
                const visitor = useAppStore.getState().users.find(
                  (u) => u.id === request.visitorId
                );
                const statusMap = {
                  pending: { label: '待处理', className: 'badge-warning' },
                  processing: { label: '处理中', className: 'badge-primary' },
                  shipped: { label: '已发货', className: 'badge-success' },
                  completed: { label: '已完成', className: 'badge-success' },
                  rejected: { label: '已拒绝', className: 'badge-danger' },
                };
                return (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-white overflow-hidden">
                        {product?.images?.[0] && (
                          <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm line-clamp-1">
                          {product?.name}
                        </p>
                        <p className="text-xs text-gray-500">申请人：{visitor?.name}</p>
                      </div>
                    </div>
                    <span className={statusMap[request.status].className}>
                      {statusMap[request.status].label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: '摊位配置', icon: Store, to: '/exhibitor/booth', color: 'bg-blue-50 text-blue-600' },
          { label: '产品管理', icon: Package, to: '/exhibitor/products', color: ' ' },
          { label: '名片管理', icon: IdCard, to: '/exhibitor/cards', color: ' ' },
          { label: '样品申请', icon: FileText, to: '/exhibitor/samples', color: ' ' },
        ].map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="card p-4 flex items-center space-x-3 hover:shadow-md transition-shadow"
          >
            <div className={`w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center`}>
              <item.icon className="w-5 h-5 text-primary-600" />
            </div>
            <span className="font-medium text-gray-900 text-sm">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
