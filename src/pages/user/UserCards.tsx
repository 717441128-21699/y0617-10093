
import { useState, useMemo } from 'react';
import {
  IdCard,
  Search,
  Phone,
  Mail,
  Building2,
  User,
  MessageCircle,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function UserCards() {
  const { currentUser, cardExchanges, users, booths } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');

  const myExchanges = useMemo(() => {
    if (!currentUser) return [];
    return cardExchanges.filter(
      (c) =>
        c.status === 'accepted' &&
        (c.fromUserId === currentUser.id || c.toUserId === currentUser.id)
    );
  }, [cardExchanges, currentUser]);

  const exchangedUsers = useMemo(() => {
    if (!currentUser) return [];
    const userIds = new Set<string>();
    myExchanges.forEach((c) => {
      if (c.fromUserId !== currentUser.id) userIds.add(c.fromUserId);
      if (c.toUserId !== currentUser.id) userIds.add(c.toUserId);
    });
    return users.filter((u) => userIds.has(u.id));
  }, [myExchanges, users, currentUser]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery) return exchangedUsers;
    return exchangedUsers.filter(
      (u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.company?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [exchangedUsers, searchQuery]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">我的名片夹</h1>
        <p className="text-gray-500 text-sm">管理您交换过的名片</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: '名片总数', value: exchangedUsers.length, icon: IdCard, color: 'bg-blue-50 text-blue-600' },
          { label: '收到的', value: myExchanges.filter((c) => c.toUserId === currentUser?.id).length, icon: User, color: 'bg-green-50 text-green-600' },
          { label: '发出的', value: myExchanges.filter((c) => c.fromUserId === currentUser?.id).length, icon: MessageCircle, color: 'bg-purple-50 text-purple-600' },
        ].map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索名片..."
            className="input pl-10"
          />
        </div>
      </div>

      {/* Card Grid */}
      {filteredUsers.length === 0 ? (
        <div className="card p-12 text-center">
          <IdCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无名片</h3>
          <p className="text-gray-500">去展会逛逛，和参展商交换名片吧</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((user) => (
            <div key={user.id} className="card overflow-hidden group hover:shadow-lg transition-shadow">
              {/* Card Header */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-5 text-white">
                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center overflow-hidden border-2 border-white/30">
                    {user.avatar ? (
                      <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-7 h-7 text-white/80" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-lg truncate">{user.name}</h3>
                    <p className="text-white/80 text-sm truncate">{user.position}</p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3">
                {user.company && (
                  <div className="flex items-center space-x-2 text-sm">
                    <Building2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-700 truncate">{user.company}</span>
                  </div>
                )}
                {user.email && (
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-700 truncate">{user.email}</span>
                  </div>
                )}
                {user.phone && (
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-700">{user.phone}</span>
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="px-4 pb-4">
                <button className="w-full btn-secondary btn-sm">
                  <MessageCircle className="w-4 h-4 mr-1.5" />
                  发送消息
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
