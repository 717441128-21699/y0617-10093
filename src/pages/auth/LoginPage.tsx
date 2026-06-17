
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ShoppingBag, Eye, EyeOff } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, users } = useAppStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = users.find((u) => u.email === email);
    if (!user) {
      setError('用户不存在，请先注册');
      return;
    }

    if (login(email)) {
      if (user.role === 'organizer') {
        navigate('/organizer/dashboard');
      } else if (user.role === 'exhibitor') {
        navigate('/exhibitor/dashboard');
      } else {
        navigate('/');
      }
    }
  };

  const quickLogin = (email: string) => {
    setEmail(email);
    setPassword('demo123456');
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in-up">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <ShoppingBag className="w-7 h-7 text-white" />
            </div>
            <span className="font-bold text-2xl text-white">云展汇</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">欢迎回来</h1>
          <p className="text-white/70">登录您的账号，探索精彩展会</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="input-label">邮箱地址</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="请输入邮箱"
                  className="input pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="input-label">密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入密码"
                  className="input pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">{error}</div>
            )}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                <span className="text-gray-600">记住我</span>
              </label>
              <a href="#" className="text-primary-600 hover:text-primary-700">忘记密码？</a>
            </div>

            <button type="submit" className="btn-primary w-full py-3 text-base">
              登录
            </button>
          </form>

          <div className="mt-6">
            <p className="text-center text-sm text-gray-500 mb-3">快速体验（演示账号）</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => quickLogin('organizer@example.com')}
                className="text-xs py-2 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
              >
                主办方
              </button>
              <button
                onClick={() => quickLogin('exhibitor1@example.com')}
                className="text-xs py-2 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
              >
                参展商
              </button>
              <button
                onClick={() => quickLogin('visitor1@example.com')}
                className="text-xs py-2 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
              >
                参观者
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              还没有账号？{' '}
              <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
                立即注册
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-white/50 text-sm mt-6">
          © 2024 云展汇. 保留所有权利
        </p>
      </div>
    </div>
  );
}
