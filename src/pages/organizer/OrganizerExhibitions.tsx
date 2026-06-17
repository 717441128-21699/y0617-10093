
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  MoreHorizontal,
  Calendar,
  Users,
  Store,
  Edit,
  Trash2,
  Eye,
  Filter,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Exhibition } from '../../types';

export default function OrganizerExhibitions() {
  const { currentUser, exhibitions, updateExhibition, addExhibition } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const myExhibitions = useMemo(
    () => exhibitions.filter((e) => e.organizerId === currentUser?.id),
    [exhibitions, currentUser]
  );

  const filteredExhibitions = useMemo(() => {
    return myExhibitions.filter((exb) => {
      const matchesSearch =
        searchQuery === ''
          ? true
          : exb.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' ? true : exb.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [myExhibitions, searchQuery, statusFilter]);

  const getStatusBadge = (status: Exhibition['status']) => {
    switch (status) {
      case 'ongoing':
        return <span className="badge-success">进行中</span>;
      case 'upcoming':
        return <span className="badge-primary">即将开始</span>;
      case 'ended':
        return <span className="badge bg-gray-100 text-gray-600">已结束</span>;
      default:
        return <span className="badge-warning">草稿</span>;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">展会管理</h1>
          <p className="text-gray-500 text-sm">管理您创建的所有展会</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          创建展会
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索展会..."
              className="input pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <div className="flex bg-gray-100 rounded-lg p-0.5">
              {[
                { key: 'all', label: '全部' },
                { key: 'ongoing', label: '进行中' },
                { key: 'upcoming', label: '即将开始' },
                { key: 'ended', label: '已结束' },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => setStatusFilter(item.key)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                    statusFilter === item.key
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Exhibition List */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  展会信息
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  时间
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  状态
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  数据
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredExhibitions.map((exhibition) => (
                <tr key={exhibition.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                        <img
                          src={exhibition.coverImage}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <Link
                          to={`/organizer/exhibitions/${exhibition.id}`}
                          className="font-medium text-gray-900 hover:text-primary-600 transition-colors"
                        >
                          {exhibition.title}
                        </Link>
                        <p className="text-sm text-gray-500 truncate max-w-xs">
                          {exhibition.theme}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{formatDate(exhibition.startTime)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(exhibition.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span>{exhibition.visitorCount.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Store className="w-4 h-4 text-gray-400" />
                        <span>
                          {
                            // @ts-ignore
                            useAppStore.getState().booths.filter(
                              (b) => b.exhibitionId === exhibition.id && b.status === 'approved'
                            ).length
                          }
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Link
                        to={`/exhibition/${exhibition.id}`}
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="查看"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="编辑"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredExhibitions.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">暂无展会</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary btn-sm mt-4"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              创建第一个展会
            </button>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <CreateExhibitionModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={(data) => {
            addExhibition({
              ...data,
              organizerId: currentUser?.id || '',
              visitorCount: 0,
              boothClickCount: 0,
              cardExchangeCount: 0,
            });
            setShowCreateModal(false);
          }}
        />
      )}
    </div>
  );
}

function CreateExhibitionModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (data: Omit<Exhibition, 'id' | 'createdAt' | 'organizerId' | 'visitorCount' | 'boothClickCount' | 'cardExchangeCount'>) => void;
}) {
  const [formData, setFormData] = useState({
    title: '',
    theme: '',
    description: '',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
    startTime: '',
    endTime: '',
    threshold: '',
    status: 'upcoming' as Exhibition['status'],
    category: '智能家居',
    location: '线上虚拟展厅',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">创建新展会</h2>
        </div>
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-4">
          <div>
            <label className="input-label">展会名称 *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          <div>
            <label className="input-label">展会主题 *</label>
            <input
              type="text"
              name="theme"
              value={formData.theme}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="input-label">开始时间 *</label>
              <input
                type="datetime-local"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div>
              <label className="input-label">结束时间 *</label>
              <input
                type="datetime-local"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="input-label">展会分类</label>
              <select name="category" value={formData.category} onChange={handleChange} className="input">
                <option value="智能家居">智能家居</option>
                <option value="新能源">新能源</option>
                <option value="服装服饰">服装服饰</option>
                <option value="人工智能">人工智能</option>
                <option value="其他">其他</option>
              </select>
            </div>
            <div>
              <label className="input-label">展会状态</label>
              <select name="status" value={formData.status} onChange={handleChange} className="input">
                <option value="draft">草稿</option>
                <option value="upcoming">即将开始</option>
                <option value="ongoing">进行中</option>
              </select>
            </div>
          </div>
          <div>
            <label className="input-label">参展门槛</label>
            <textarea
              name="threshold"
              value={formData.threshold}
              onChange={handleChange}
              rows={2}
              className="input resize-none"
            />
          </div>
          <div>
            <label className="input-label">展会介绍</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="input resize-none"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              取消
            </button>
            <button type="submit" className="btn-primary flex-1">
              创建展会
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
