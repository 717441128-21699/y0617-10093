
import { useState, useMemo } from 'react';
import { Star, Search, MessageSquare } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function UserReviews() {
  const { currentUser, reviews, booths, addReview } = useAppStore();
  const [activeTab, setActiveTab] = useState<'all' | 'pending'>('all');
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [selectedBoothId, setSelectedBoothId] = useState('');
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');

  const myReviews = useMemo(() => {
    if (!currentUser) return [];
    return reviews.filter((r) => r.visitorId === currentUser.id);
  }, [reviews, currentUser]);

  const visitedBooths = useMemo(() => {
    // 模拟已参观过的摊位
    return booths.filter(
      (b) => b.status === 'approved' && !myReviews.some((r) => r.boothId === b.id)
    );
  }, [booths, myReviews]);

  const handleSubmit = () => {
    if (!currentUser || !selectedBoothId || !content) return;
    addReview({
      boothId: selectedBoothId,
      visitorId: currentUser.id,
      exhibitionId: booths.find((b) => b.id === selectedBoothId)?.exhibitionId || '',
      rating,
      content,
    });
    setShowWriteModal(false);
    setContent('');
    setRating(5);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">我的评价</h1>
          <p className="text-gray-500 text-sm">管理您的参展商评价</p>
        </div>
        <button
          onClick={() => setShowWriteModal(true)}
          className="btn-primary"
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          写评价
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit">
        {[
          { key: 'all', label: '全部评价' },
          { key: 'pending', label: '待评价' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
            {tab.key === 'all' && (
              <span className="ml-1.5 text-xs bg-gray-100 px-1.5 py-0.5 rounded-full">
                {myReviews.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Reviews List */}
      {activeTab === 'all' && (
        <div className="space-y-4">
          {myReviews.length === 0 ? (
            <div className="card p-12 text-center">
              <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无评价</h3>
              <p className="text-gray-500">去展会参观后给参展商写个评价吧</p>
            </div>
          ) : (
            myReviews.map((review) => {
              const booth = booths.find((b) => b.id === review.boothId);
              return (
                <div key={review.id} className="card p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        {booth?.logo && (
                          <img src={booth.logo} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {booth?.companyName}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < review.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{review.content}</p>
                  {review.response && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-primary-600 font-medium mb-1">
                        商家回复
                      </p>
                      <p className="text-sm text-gray-600">{review.response}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {activeTab === 'pending' && (
        <div className="space-y-4">
          {visitedBooths.length === 0 ? (
            <div className="card p-12 text-center">
              <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无可评价</h3>
              <p className="text-gray-500">所有参观过的摊位都已评价</p>
            </div>
          ) : (
            visitedBooths.slice(0, 5).map((booth) => (
              <div
                key={booth.id}
                className="card p-5 flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                    <img src={booth.logo} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{booth.companyName}</h3>
                    <p className="text-xs text-gray-500">{booth.industry}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedBoothId(booth.id);
                    setShowWriteModal(true);
                  }}
                  className="btn-primary btn-sm"
                >
                  去评价
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Write Review Modal */}
      {showWriteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">写评价</h2>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="input-label">选择参展商</label>
                <select
                  value={selectedBoothId}
                  onChange={(e) => setSelectedBoothId(e.target.value)}
                  className="input"
                >
                  <option value="">请选择</option>
                  {visitedBooths.map((booth) => (
                    <option key={booth.id} value={booth.id}>
                      {booth.companyName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="input-label">评分</label>
                <div className="flex space-x-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i + 1)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          i < rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="input-label">评价内容</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                  placeholder="分享您的参观体验..."
                  className="input resize-none"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => setShowWriteModal(false)}
                className="btn-secondary flex-1"
              >
                取消
              </button>
              <button
                onClick={handleSubmit}
                disabled={!selectedBoothId || !content}
                className="btn-primary flex-1"
              >
                提交评价
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
