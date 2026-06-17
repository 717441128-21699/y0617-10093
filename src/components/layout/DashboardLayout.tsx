
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Users,
  ShoppingBag,
  Video,
  BarChart3,
  Settings,
  Store,
  Package,
  IdCard,
  FileText,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

interface DashboardLayoutProps {
  role: 'organizer' | 'exhibitor' | 'visitor';
}

export default function DashboardLayout({ role }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { currentUser, logout } = useAppStore();
  const navigate = useNavigate();

  const organizerMenu = [
    { to: '/organizer/dashboard', label: '数据概览', icon: LayoutDashboard },
    { to: '/organizer/exhibitions', label: '展会管理', icon: Calendar },
    { to: '/organizer/live', label: '直播管理', icon: Video },
    { to: '/organizer/exhibitors', label: '参展商管理', icon: Users },
    { to: '/organizer/analytics', label: '数据分析', icon: BarChart3 },
  ];

  const exhibitorMenu = [
    { to: '/exhibitor/dashboard', label: '数据概览', icon: LayoutDashboard },
    { to: '/exhibitor/booth', label: '摊位配置', icon: Store },
    { to: '/exhibitor/products', label: '产品管理', icon: Package },
    { to: '/exhibitor/cards', label: '名片管理', icon: IdCard },
    { to: '/exhibitor/samples', label: '样品申请', icon: FileText },
    { to: '/exhibitor/reviews', label: '评价管理', icon: BarChart3 },
  ];

  const visitorMenu = [
    { to: '/user/profile', label: '个人信息', icon: User },
    { to: '/user/cards', label: '我的名片夹', icon: IdCard },
    { to: '/user/appointments', label: '我的预约', icon: Calendar },
    { to: '/user/reviews', label: '我的评价', icon: FileText },
    { to: '/user/settings', label: '账号设置', icon: Settings },
  ];

  const menuItems = role === 'organizer' ? organizerMenu : role === 'exhibitor' ? exhibitorMenu : visitorMenu;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleLabel = () => {
    switch (role) {
      case 'organizer':
        return '主办方';
      case 'exhibitor':
        return '参展商';
      default:
        return '参观者';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside
        className={cn(
          'bg-white border-r border-gray-200 flex flex-col transition-all duration-300 flex-shrink-0',
          collapsed ? 'w-20' : 'w-64'
        )}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
          {!collapsed && (
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-accent-400 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg text-gray-900">云展汇</span>
            </Link>
          )}
          {collapsed && (
            <div className="w-8 h-8 mx-auto bg-gradient-to-br from-primary-600 to-accent-400 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
                  collapsed && 'justify-center'
                )
              }
            >
              <item.icon className={cn('w-5 h-5 flex-shrink-0', !collapsed && 'mr-3')} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-2 border-t border-gray-100">
          {currentUser && (
            <div
              className={cn(
                'p-3 rounded-lg bg-gray-50 mb-2',
                collapsed && 'text-center'
              )}
            >
              <div className={cn('flex items-center', collapsed && 'justify-center')}>
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {currentUser.avatar ? (
                    <img src={currentUser.avatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-5 h-5 text-primary-600" />
                  )}
                </div>
                {!collapsed && (
                  <div className="ml-3 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{currentUser.name}</p>
                    <p className="text-xs text-gray-500 truncate">{getRoleLabel()}</p>
                  </div>
                )}
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={cn(
              'flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors',
              collapsed && 'justify-center'
            )}
          >
            <LogOut className={cn('w-5 h-5', !collapsed && 'mr-3')} />
            {!collapsed && <span>退出登录</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">
              {role === 'organizer' && '主办方后台'}
              {role === 'exhibitor' && '参展商后台'}
              {role === 'visitor' && '个人中心'}
            </h1>
          </div>
          <Link to="/" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            返回首页 →
          </Link>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
