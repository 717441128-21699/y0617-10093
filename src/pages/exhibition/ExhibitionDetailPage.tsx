
import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Users,
  Store,
  Clock,
  ArrowRight,
  Play,
  ChevronRight,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function ExhibitionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { exhibitions, booths, liveSessions, products } = useAppStore();

  const exhibition = exhibitions.find((e) => e.id === id);
  const approvedBooths = booths.filter(
    (b) => b.exhibitionId === id && b.status === 'approved'
  );
  const sessions = liveSessions.filter((s) => s.exhibitionId === id);
  const [activeTab, setActiveTab] = useState<'overview' | 'exhibitors' | 'live'>('overview');

  const boothProducts = useMemo(() => {
    const boothIds = approvedBooths.map((b) => b.id);
    return products.filter((p) => boothIds.includes(p.boothId)).slice(0, 8);
  }, [products, approvedBooths]);

  if (!exhibition) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">展会不存在</p>
          <Link to="/" className="btn-primary">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  const getStatusText = () => {
    switch (exhibition.status) {
      case 'ongoing':
        return { text: '展会进行中', className: 'bg-green-500' };
      case 'upcoming':
        return { text: '即将开始', className: 'bg-blue-500' };
      case 'ended':
        return { text: '展会已结束', className: 'bg-gray-500' };
      default:
        return { text: '筹备中', className: 'bg-yellow-500' };
    }
  };

  const status = getStatusText();

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={exhibition.coverImage}
          alt={exhibition.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="container mx-auto">
            <div className="flex items-center space-x-3 mb-3">
              <span className={`w-2 h-2 rounded-full ${status.className} animate-pulse`} />
              <span className="text-white/90 text-sm">{status.text}</span>
              <span className="badge-accent">{exhibition.category}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              {exhibition.title}
            </h1>
            <p className="text-white/80 text-lg mb-4">{exhibition.theme}</p>
            <div className="flex flex-wrap gap-4 text-white/80 text-sm">
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(exhibition.startTime)} - {formatDate(exhibition.endTime)}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <MapPin className="w-4 h-4" />
                <span>{exhibition.location}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Store className="w-4 h-4" />
                <span>{approvedBooths.length}家参展商</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Users className="w-4 h-4" />
                <span>{exhibition.visitorCount.toLocaleString()}位观众</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Action Bar */}
        <div className="card p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span className="text-sm text-gray-600">官方认证展会</span>
          </div>
          <div className="flex gap-3">
            {exhibition.status === 'ongoing' && (
              <Link
                to={`/exhibition/${id}/hall`}
                className="btn-primary"
              >
                进入虚拟大厅
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            )}
            {exhibition.status === 'upcoming' && (
              <button className="btn-accent">
                预约提醒
                <Clock className="w-4 h-4 ml-1.5" />
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit mb-8">
          {[
            { key: 'overview', label: '展会介绍' },
            { key: 'exhibitors', label: '参展商' },
            { key: 'live', label: '直播讲座' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="card p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">展会介绍</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {exhibition.description}
                </p>
              </div>

              <div className="card p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">参展门槛</h2>
                <div className="bg-primary-50 border border-primary-100 rounded-lg p-4">
                  <p className="text-primary-700">{exhibition.threshold}</p>
                </div>
              </div>

              {/* Featured Products */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-gray-900">热门产品</h2>
                  <Link
                    to={`/exhibition/${id}/hall`}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
                  >
                    查看全部
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {boothProducts.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="group"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden mb-2 bg-gray-100">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-primary-600">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500">{product.price}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="card p-6">
                <h3 className="font-bold text-gray-900 mb-4">展会数据</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">参观人数</span>
                    <span className="font-bold text-gray-900">
                      {exhibition.visitorCount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">展位点击</span>
                    <span className="font-bold text-gray-900">
                      {exhibition.boothClickCount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">名片交换</span>
                    <span className="font-bold text-gray-900">
                      {exhibition.cardExchangeCount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">参展商数</span>
                    <span className="font-bold text-gray-900">
                      {approvedBooths.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Upcoming Live */}
              {sessions.length > 0 && (
                <div className="card p-6">
                  <h3 className="font-bold text-gray-900 mb-4">精彩直播</h3>
                  <div className="space-y-3">
                    {sessions.slice(0, 3).map((session) => (
                      <div
                        key={session.id}
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                          <Play className="w-5 h-5 text-primary-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 text-sm line-clamp-1">
                            {session.title}
                          </p>
                          <p className="text-xs text-gray-500">{session.speaker}</p>
                          <p className="text-xs text-primary-600 mt-0.5">
                            {formatDateTime(session.startTime)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Apply Button */}
              <div className="card p-6 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
                <Building2 className="w-8 h-8 mb-3 opacity-80" />
                <h3 className="font-bold text-lg mb-2">想参展吗？</h3>
                <p className="text-white/80 text-sm mb-4">
                  申请摊位，展示您的产品和品牌
                </p>
                <Link to="/register" className="btn bg-white text-primary-600 w-full hover:bg-gray-100">
                  申请参展
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'exhibitors' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {approvedBooths.map((booth) => (
                <Link
                  key={booth.id}
                  to={`/booth/${booth.id}`}
                  className="card-hover p-5"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <img
                        src={booth.logo}
                        alt={booth.companyName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">
                        {booth.companyName}
                      </h3>
                      <p className="text-xs text-primary-600 mb-2">
                        摊位号：{booth.boothNumber}
                      </p>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {booth.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400">{booth.industry}</span>
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <span className="flex items-center space-x-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>{booth.visitCount}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'live' && (
          <div>
            {sessions.length === 0 ? (
              <div className="text-center py-16 card">
                <Play className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">暂无直播安排</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sessions.map((session) => (
                  <div key={session.id} className="card overflow-hidden">
                    <div className="relative h-48 bg-gray-200">
                      {session.coverImage && (
                        <img
                          src={session.coverImage}
                          alt={session.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className={`badge mb-2 ${
                          session.status === 'ongoing'
                            ? 'bg-red-500 text-white'
                            : session.status === 'ended'
                            ? 'bg-gray-500 text-white'
                            : 'bg-blue-500 text-white'
                        }`}>
                          {session.status === 'ongoing' && '直播中'}
                          {session.status === 'scheduled' && '预告'}
                          {session.status === 'ended' && '已结束'}
                        </span>
                        <h3 className="text-white font-bold text-lg">{session.title}</h3>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {session.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <span>主讲：{session.speaker}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                          <Users className="w-4 h-4" />
                          <span>{session.appointmentCount}人预约</span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm text-primary-600">
                          {formatDateTime(session.startTime)}
                        </span>
                        {session.status === 'scheduled' && (
                          <button className="btn-primary btn-sm">
                            预约观看
                          </button>
                        )}
                        {session.status === 'ongoing' && (
                          <button className="btn-accent btn-sm">
                            立即观看
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
