
import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Users,
  Store,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Clock,
  Search,
  Filter,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Exhibition } from '../../types';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const { exhibitions } = useAppStore();

  const [activeTab, setActiveTab] = useState<'all' | 'ongoing' | 'upcoming' | 'ended'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');

  const categories = ['全部', '智能家居', '新能源', '服装服饰', '人工智能'];

  const filteredExhibitions = useMemo(() => {
    return exhibitions.filter((exb) => {
      const matchesTab =
        activeTab === 'all'
          ? true
          : exb.status === activeTab;
      const matchesCategory =
        selectedCategory === '全部' ? true : exb.category === selectedCategory;
      const matchesSearch =
        searchQuery === ''
          ? true
          : exb.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            exb.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            exb.theme.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [exhibitions, activeTab, selectedCategory, searchQuery]);

  const getStatusBadge = (status: Exhibition['status']) => {
    switch (status) {
      case 'ongoing':
        return (
          <span className="badge-success flex items-center space-x-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span>进行中</span>
          </span>
        );
      case 'upcoming':
        return <span className="badge-primary">即将开始</span>;
      case 'ended':
        return <span className="badge bg-gray-100 text-gray-600">已结束</span>;
      default:
        return null;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const stats = [
    { label: '累计展会', value: '200+', icon: Calendar, color: 'text-blue-500 bg-blue-50' },
    { label: '参展企业', value: '5000+', icon: Store, color: 'text-green-500 bg-green-50' },
    { label: '专业观众', value: '50万+', icon: Users, color: 'text-purple-500 bg-purple-50' },
    { label: '名片交换', value: '100万+', icon: TrendingUp, color: 'text-orange-500 bg-orange-50' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-primary-400 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-accent-400" />
              <span className="text-sm">全新升级的线上展会体验</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              探索无限商机
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-accent-200 bg-clip-text text-transparent">
                连接全球展会
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              足不出户，逛遍全球展会。与优质展商在线交流，发现无限商机。
            </p>

            <div className="relative max-w-xl mx-auto mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                defaultValue={searchQuery}
                placeholder="搜索展会、参展商、产品..."
                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-800 text-base focus:ring-2 focus:ring-accent-400 outline-none shadow-xl"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/?tab=ongoing" className="btn-accent btn-lg">
                立即观展
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/register" className="btn btn-lg bg-white/10 text-white border border-white/30 hover:bg-white/20">
                成为参展商
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      {/* Exhibition List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <h2 className="section-title mb-2">发现精彩展会</h2>
              <p className="text-gray-500">探索各行各业的优质线上展会</p>
            </div>
          </div>

          {/* Tabs & Filters */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: '全部展会' },
                { key: 'ongoing', label: '进行中' },
                { key: 'upcoming', label: '即将开始' },
                { key: 'ended', label: '已结束' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.key
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {categories.slice(0, 5).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-primary-100 text-primary-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Exhibition Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExhibitions.map((exhibition, index) => (
              <Link
                key={exhibition.id}
                to={`/exhibition/${exhibition.id}`}
                className="card-hover group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={exhibition.coverImage}
                    alt={exhibition.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    {getStatusBadge(exhibition.status)}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="badge-accent">{exhibition.category}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
                    {exhibition.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {exhibition.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4 text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(exhibition.startTime)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{exhibition.visitorCount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center mt-3 pt-3 border-t border-gray-100">
                    <MapPin className="w-4 h-4 text-gray-400 mr-1.5" />
                    <span className="text-xs text-gray-500">{exhibition.location}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredExhibitions.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">暂无相关展会</h3>
              <p className="text-gray-500">试试其他关键词或分类吧</p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">为什么选择云展汇</h2>
            <p className="text-gray-500">打造专业、高效、便捷的线上展会平台</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Store,
                title: '沉浸式虚拟展厅',
                desc: '3D虚拟展厅设计，仿佛置身现场。浏览摊位、查看产品、在线交流，一应俱全。',
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: Users,
                title: '精准商贸配对',
                desc: '智能推荐系统，精准匹配供需。名片互换、在线洽谈，高效拓展商务人脉。',
                color: 'from-green-500 to-green-600',
              },
              {
                icon: Clock,
                title: '随时观展参展',
                desc: '打破时空限制，随时随地参与展会。24小时不打烊，商机永不落幕。',
                color: 'from-purple-500 to-purple-600',
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="card p-8 text-center group hover:shadow-xl transition-all duration-300"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-700 to-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">准备好开启您的线上展会之旅了吗？</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            立即注册，免费体验全新的线上展会模式。无论是参展还是观展，云展汇都能满足您的需求。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="btn btn-lg bg-white text-primary-700 hover:bg-gray-100">
              免费注册
            </Link>
            <Link to="/" className="btn btn-lg border-2 border-white text-white hover:bg-white/10">
              了解更多
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
