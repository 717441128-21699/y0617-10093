
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Users,
  Bell,
  Play,
  Video,
  Check,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function UserAppointments() {
  const { currentUser, liveAppointments, liveSessions, toggleAppointment } = useAppStore();

  const myAppointments = useMemo(() => {
    if (!currentUser) return [];
    return liveAppointments.filter((a) => a.userId === currentUser.id);
  }, [liveAppointments, currentUser]);

  const appointedSessions = useMemo(() => {
    const sessionIds = myAppointments.map((a) => a.sessionId);
    return liveSessions
      .filter((s) => sessionIds.includes(s.id))
      .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
  }, [liveSessions, myAppointments]);

  const upcomingCount = appointedSessions.filter((s) => s.status === 'scheduled').length;
  const ongoingCount = appointedSessions.filter((s) => s.status === 'ongoing').length;

  const handleToggle = (sessionId: string) => {
    if (!currentUser) return;
    toggleAppointment(sessionId, currentUser.id);
  };

  const isAppointed = (sessionId: string) => {
    return myAppointments.some((a) => a.sessionId === sessionId);
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">我的预约</h1>
        <p className="text-gray-500 text-sm">管理您预约的直播讲座</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: '已预约', value: appointedSessions.length, icon: Calendar, color: 'bg-blue-50 text-blue-600' },
          { label: '即将开始', value: upcomingCount, icon: Clock, color: 'bg-yellow-50 text-yellow-600' },
          { label: '直播中', value: ongoingCount, icon: Play, color: 'bg-red-50 text-red-600' },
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

      {/* Appointment List */}
      {appointedSessions.length === 0 ? (
        <div className="card p-12 text-center">
          <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无预约</h3>
          <p className="text-gray-500 mb-4">去展会看看有哪些精彩直播吧</p>
          <Link to="/" className="btn-primary">
            浏览展会
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {appointedSessions.map((session) => {
            const { date, time } = formatDateTime(session.startTime);
            const appointed = isAppointed(session.id);
            return (
              <div key={session.id} className="card overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-56 h-36 md:h-auto relative bg-gray-200 flex-shrink-0">
                    {session.coverImage && (
                      <img
                        src={session.coverImage}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent md:bg-gradient-to-t" />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`badge ${
                          session.status === 'ongoing'
                            ? 'bg-red-500 text-white'
                            : session.status === 'scheduled'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-500 text-white'
                        }`}
                      >
                        {session.status === 'ongoing' && '直播中'}
                        {session.status === 'scheduled' && '预告'}
                        {session.status === 'ended' && '已结束'}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 p-5">
                    <h3 className="font-bold text-lg text-gray-900 mb-1">
                      {session.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">主讲：{session.speaker}</p>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                      {session.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{session.appointmentCount}人预约</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      {session.status === 'ongoing' && (
                        <button className="btn-danger">
                          <Play className="w-4 h-4 mr-2" />
                          立即观看
                        </button>
                      )}
                      <button
                        onClick={() => handleToggle(session.id)}
                        className={appointed ? 'btn-secondary' : 'btn-primary'}
                      >
                        {appointed ? (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            已预约
                          </>
                        ) : (
                          <>
                            <Bell className="w-4 h-4 mr-2" />
                            预约提醒
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
