
import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Search,
  Grid3x3,
  List,
  Filter,
  Eye,
  TrendingUp,
  Store,
  Building2,
  ChevronLeft,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function VirtualHallPage() {
  const { id } = useParams<{ id: string }>();
  const { exhibitions, booths } = useAppStore();

  const exhibition = exhibitions.find((e) => e.id === id);
  const approvedBooths = booths.filter(
    (b) => b.exhibitionId === id && b.status === 'approved'
  );

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('全部');
  const [sortBy, setSortBy] = useState<'popular' | 'name'>('popular');

  const industries = useMemo(() => {
    const set = new Set(approvedBooths.map((b) => b.industry));
    return ['全部', ...Array.from(set)];
  }, [approvedBooths]);

  const filteredBooths = useMemo(() => {
    let result = [...approvedBooths];

    if (searchQuery) {
      result = result.filter(
        (b) =>
          b.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedIndustry !== '全部') {
      result = result.filter((b) => b.industry === selectedIndustry);
    }

    if (sortBy === 'popular') {
      result.sort((a, b) => b.visitCount - a.visitCount);
    } else {
      result.sort((a, b) => a.companyName.localeCompare(b.companyName));
    }

    return result;
  }, [approvedBooths, searchQuery, selectedIndustry, sortBy]);

  if (!exhibition) {
    return <div className="p-8 text-center">展会不存在</div>;
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-600 text-white py-8">
        <div className="container mx-auto px-4">
          <Link
            to={`/exhibition/${id}`}
            className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>返回展会详情</span>
          </Link>
          <h1 className="text-3xl font-bold mb-2">{exhibition.title}</h1>
          <p className="text-white/80">虚拟大厅 · {approvedBooths.length}家参展商</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Toolbar */}
        <div className="card p-4 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索参展商..."
                className="input pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Industry Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="input py-2 text-sm"
                >
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="input py-2 text-sm"
                >
                  <option value="popular">按热度排序</option>
                  <option value="name">按名称排序</option>
                </select>
              </div>

              {/* View Mode */}
              <div className="flex bg-gray-100 rounded-lg p-0.5">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Booth Grid/List */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredBooths.map((booth, index) => (
              <Link
                key={booth.id}
                to={`/booth/${booth.id}`}
                className="card-hover group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <div className="relative h-40 bg-gradient-to-br from-primary-600 to-primary-800">
                  {booth.banner ? (
                    <img
                      src={booth.banner}
                      alt=""
                      className="w-full h-full object-cover opacity-80"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs text-white/80">
                      摊位 {booth.boothNumber}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start space-x-3 -mt-8 relative z-10">
                    <div className="w-14 h-14 rounded-xl border-3 border-white bg-white shadow-md overflow-hidden flex-shrink-0">
                      <img
                        src={booth.logo}
                        alt={booth.companyName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 pt-1">
                      <h3 className="font-bold text-gray-900 text-sm line-clamp-1 group-hover:text-primary-600 transition-colors">
                        {booth.companyName}
                      </h3>
                      <span className="text-xs text-primary-600">{booth.industry}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-3 mb-3">
                    {booth.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{booth.visitCount.toLocaleString()} 访问</span>
                    </div>
                    <Store className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredBooths.map((booth, index) => (
              <Link
                key={booth.id}
                to={`/booth/${booth.id}`}
                className="card-hover p-5 flex items-center space-x-5 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={booth.logo}
                    alt={booth.companyName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {booth.companyName}
                    </h3>
                    <span className="badge-primary">摊位 {booth.boothNumber}</span>
                    <span className="badge bg-gray-100 text-gray-600">{booth.industry}</span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-2">
                    {booth.description}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-gray-400">
                    <span className="flex items-center space-x-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{booth.visitCount.toLocaleString()} 访问</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>产品展示</span>
                    </span>
                  </div>
                </div>
                <div className="hidden sm:block flex-shrink-0">
                  <span className="text-primary-600 text-sm font-medium">
                    进入展位 →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filteredBooths.length === 0 && (
          <div className="text-center py-16 card">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">没有找到匹配的参展商</p>
          </div>
        )}
      </div>
    </div>
  );
}
