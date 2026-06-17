
import { useState, useMemo } from 'react';
import {
  IdCard,
  Check,
  X,
  Clock,
  User,
  Mail,
  Phone,
  Building2,
  Search,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function ExhibitorCards() {
  const { currentUser, booths, cardExchanges, users, respondCardRequest } =
    useAppStore();

  const [activeTab, setActiveTab] = useState<'pending' | 'accepted' | 'sent'>('pending');
  const [searchQuery, setSearchQuery] = useState('');

  const myBooths = useMemo(
    () => booths.filter((b) => b.exhibitorId === currentUser?.id),
    [booths, currentUser]
  );

  const receivedCards = useMemo(
    () =>
      cardExchanges.filter((c) =>
        myBooths.some((b) => c.boothId === b.id && c.toUserId === currentUser?.id)
      ),
    [cardExchanges, myBooths, currentUser]
  );

  const filteredCards = useMemo(() => {
    let cards = receivedCards;
    if (activeTab !== 'sent') {
      cards = cards.filter((c) => c.status === activeTab);
    }
    if (searchQuery) {
      cards = cards.filter((c) => {
        const user = users.find((u) => u.id === c.fromUserId);
        return (
          user?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user?.company?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      });
    }
    return cards;
  }, [receivedCards, activeTab, searchQuery, users]);

  const handleAccept = (id: string) => {
    respondCardRequest(id, 'accepted');
  };

  const handleReject = (id: string) => {
    respondCardRequest(id, 'rejected');
  };

  const tabs = [
    { key: 'pending', label: '待处理', icon: Clock, count: receivedCards.filter(c => c.status === 'pending').length },
    { key: 'accepted', label: '已通过', icon: Check, count: receivedCards.filter(c => c.status === 'accepted').length },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">名片管理</h1>
        <p className="text-gray-500 text-sm">管理收到的名片交换请求</p>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.key
                      ? 'bg-primary-100 text-primary-600'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索名片..."
            className="input pl-9 py-2 text-sm"
          />
        </div>
      </div>

      {/* Card List */}
      {filteredCards.length === 0 ? (
        <div className="card p-12 text-center">
          <IdCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {activeTab === 'pending' ? '暂无待处理名片' : '暂无已通过名片'}
          </h3>
          <p className="text-gray-500">
            {activeTab === 'pending'
              ? '等待参观者发送名片交换请求'
              : '通过的名片会显示在这里'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCards.map((exchange) => {
            const fromUser = users.find((u) => u.id === exchange.fromUserId);
            const booth = myBooths.find((b) => b.id === exchange.boothId);
            return (
              <div key={exchange.id} className="card overflow-hidden">
                {/* Card Header */}
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-5 text-white">
                  <div className="flex items-center space-x-3">
                    <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center overflow-hidden border-2 border-white/30">
                      {fromUser?.avatar ? (
                        <img
                          src={fromUser.avatar}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-7 h-7 text-white/80" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-lg">{fromUser?.name}</h3>
                      <p className="text-white/80 text-sm">{fromUser?.position}</p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3">
                  {fromUser?.company && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{fromUser.company}</span>
                    </div>
                  )}
                  {fromUser?.email && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700 truncate">{fromUser.email}</span>
                    </div>
                  )}
                  {fromUser?.phone && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{fromUser.phone}</span>
                    </div>
                  )}
                  {exchange.message && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500 mb-1">留言</p>
                      <p className="text-sm text-gray-700">{exchange.message}</p>
                    </div>
                  )}
                  {booth && (
                    <div className="pt-2">
                      <span className="badge bg-gray-100 text-gray-600">
                        来自 {booth.companyName}
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                {exchange.status === 'pending' && (
                  <div className="px-4 pb-4 flex gap-3">
                    <button
                      onClick={() => handleAccept(exchange.id)}
                      className="flex-1 btn-primary btn-sm"
                    >
                      <Check className="w-4 h-4 mr-1.5" />
                      接受
                    </button>
                    <button
                      onClick={() => handleReject(exchange.id)}
                      className="flex-1 btn-secondary btn-sm text-gray-600"
                    >
                      <X className="w-4 h-4 mr-1.5" />
                      拒绝
                    </button>
                  </div>
                )}
                {exchange.status === 'accepted' && (
                  <div className="px-4 pb-4">
                    <div className="text-center py-2 bg-green-50 rounded-lg">
                      <span className="text-sm text-green-600 font-medium">
                        ✓ 名片已交换
                      </span>
                    </div>
                  </div>
                )}
                {exchange.status === 'rejected' && (
                  <div className="px-4 pb-4">
                    <div className="text-center py-2 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-500">已拒绝</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
