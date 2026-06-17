
import { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Play,
  Calendar,
  Users,
  Edit,
  Trash2,
  Video,
  Clock,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function OrganizerLive() {
  const { currentUser, liveSessions, exhibitions, addLiveSession, updateLiveSession } =
    useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingSession, setEditingSession] = useState<any>(null);

  const myExhibitions = useMemo(
    () => exhibitions.filter((e) => e.organizerId === currentUser?.id),
    [exhibitions, currentUser]
  );

  const mySessions = useMemo(
    () =>
      liveSessions.filter((s) =>
        myExhibitions.some((e) => e.id === s.exhibitionId)
      ),
    [liveSessions, myExhibitions]
  );

  const filteredSessions = useMemo(() => {
    if (!searchQuery) return mySessions;
    return mySessions.filter(
      (s) =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.speaker.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [mySessions, searchQuery]);

  const [formData, setFormData] = useState({
    exhibitionId: '',
    title: '',
    speaker: '',
    description: '',
    startTime: '',
    endTime: '',
    liveUrl: '',
    status: 'scheduled' as const,
    appointmentCount: 0,
  });

  const handleOpenModal = (session?: any) => {
    if (session) {
      setEditingSession(session);
      setFormData({
        exhibitionId: session.exhibitionId,
        title: session.title,
        speaker: session.speaker,
        description: session.description,
        startTime: session.startTime.slice(0, 16),
        endTime: session.endTime.slice(0, 16),
        liveUrl: session.liveUrl || '',
        status: session.status,
        appointmentCount: session.appointmentCount,
      });
    } else {
      setEditingSession(null);
      setFormData({
        exhibitionId: myExhibitions[0]?.id || '',
        title: '',
        speaker: '',
        description: '',
        startTime: '',
        endTime: '',
        liveUrl: '',
        status: 'scheduled',
        appointmentCount: 0,
      });
    }
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingSession) {
      updateLiveSession(editingSession.id, {
        ...formData,
        startTime: formData.startTime ? new Date(formData.startTime).toISOString() : '',
        endTime: formData.endTime ? new Date(formData.endTime).toISOString() : '',
      });
    } else {
      addLiveSession({
        ...formData,
        startTime: formData.startTime ? new Date(formData.startTime).toISOString() : '',
        endTime: formData.endTime ? new Date(formData.endTime).toISOString() : '',
        coverImage: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&h=400&fit=crop',
      });
    }
    setShowModal(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ongoing':
        return (
          <span className="badge-danger flex items-center w-fit">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse mr-1" />
            直播中
          </span>
        );
      case 'scheduled':
        return <span className="badge-primary">预告中</span>;
      default:
        return <span className="badge bg-gray-100 text-gray-600">已结束</span>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">直播管理</h1>
          <p className="text-gray-500 text-sm">管理展会的直播讲座</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          disabled={myExhibitions.length === 0}
          className="btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          创建直播
        </button>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索直播..."
            className="input pl-10"
          />
        </div>
      </div>

      {/* Session List */}
      {myExhibitions.length === 0 ? (
        <div className="card p-12 text-center">
          <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无展会</h3>
          <p className="text-gray-500">请先创建展会后再添加直播</p>
        </div>
      ) : filteredSessions.length === 0 ? (
        <div className="card p-12 text-center">
          <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无直播</h3>
          <p className="text-gray-500 mb-4">点击上方按钮创建您的第一场直播</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSessions.map((session) => {
            const exhibition = exhibitions.find((e) => e.id === session.exhibitionId);
            return (
              <div key={session.id} className="card overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="relative h-40 bg-gray-200">
                  {session.coverImage && (
                    <img
                      src={session.coverImage}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 left-3">
                    {getStatusBadge(session.status)}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold line-clamp-1">
                      {session.title}
                    </h3>
                  </div>
                  {session.status === 'ongoing' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600 mb-2">
                    主讲：{session.speaker}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(session.startTime).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {new Date(session.startTime).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{session.appointmentCount}人预约</span>
                    </div>
                  </div>
                  {exhibition && (
                    <div className="text-xs text-gray-400 mb-3">
                      所属展会：{exhibition.title}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenModal(session)}
                      className="flex-1 btn-secondary btn-sm"
                    >
                      <Edit className="w-3.5 h-3.5 mr-1" />
                      编辑
                    </button>
                    <button className="flex-1 btn-primary btn-sm">
                      {session.status === 'scheduled' ? '开始直播' : '查看详情'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                {editingSession ? '编辑直播' : '创建直播'}
              </h2>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-4">
              <div>
                <label className="input-label">所属展会 *</label>
                <select
                  value={formData.exhibitionId}
                  onChange={(e) =>
                    setFormData({ ...formData, exhibitionId: e.target.value })
                  }
                  className="input"
                >
                  {myExhibitions.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="input-label">直播标题 *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input"
                />
              </div>
              <div>
                <label className="input-label">主讲人 *</label>
                <input
                  type="text"
                  value={formData.speaker}
                  onChange={(e) => setFormData({ ...formData, speaker: e.target.value })}
                  className="input"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">开始时间 *</label>
                  <input
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({ ...formData, startTime: e.target.value })
                    }
                    className="input"
                  />
                </div>
                <div>
                  <label className="input-label">结束时间 *</label>
                  <input
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="input"
                  />
                </div>
              </div>
              <div>
                <label className="input-label">直播描述</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  className="input resize-none"
                />
              </div>
              <div>
                <label className="input-label">直播链接</label>
                <input
                  type="url"
                  value={formData.liveUrl}
                  onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                  className="input"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="input-label">直播状态</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as any })
                  }
                  className="input"
                >
                  <option value="scheduled">预告中</option>
                  <option value="ongoing">直播中</option>
                  <option value="ended">已结束</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="btn-secondary flex-1"
              >
                取消
              </button>
              <button onClick={handleSave} className="btn-primary flex-1">
                {editingSession ? '保存' : '创建'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
