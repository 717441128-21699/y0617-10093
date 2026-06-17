
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ShoppingBag, Building2, Users, Briefcase, Check } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { UserRole } from '../../types';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>('visitor');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    company: '',
    position: '',
    bio: '',
  });
  const [error, setError] = useState('');
  const { register } = useAppStore();
  const navigate = useNavigate();

  const roles = [
    { value: 'visitor', label: '参观者', icon: Users, desc: '浏览展会，与参展商交流' },
    { value: 'exhibitor', label: '参展商', icon: Building2, desc: '申请摊位，展示产品' },
    { value: 'organizer', label: '主办方', icon: Briefcase, desc: '创建展会，管理运营' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep1 = () => {
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      setError('请填写所有必填项');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('两次输入的密码不一致');
      return false;
    }
    if (formData.password.length < 6) {
      setError('密码长度至少6位');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    setError('');
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name) {
      setError('请输入姓名');
      return;
    }

    try {
      register({
        ...formData,
        role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`,
      });

      if (role === 'organizer') {
        navigate('/organizer/dashboard');
      } else if (role === 'exhibitor') {
        navigate('/exhibitor/dashboard');
      } else {
        navigate('/');
      }
    } catch (e) {
      setError('注册失败，请重试');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4 py-8">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6 animate-fade-in-up">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <ShoppingBag className="w-7 h-7 text-white" />
            </div>
            <span className="font-bold text-2xl text-white">云展汇</span>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-1">创建账号</h1>
          <p className="text-white/70 text-sm">加入云展汇，开启线上展会新体验</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-center mb-6">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    step >= s ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
                {s < 2 && (
                  <div
                    className={`w-16 h-0.5 mx-2 transition-colors ${
                      step > s ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="input-label">选择身份</label>
                <div className="grid grid-cols-3 gap-3">
                  {roles.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setRole(r.value as UserRole)}
                      className={`p-3 rounded-xl border-2 transition-all text-center ${
                        role === r.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <r.icon
                        className={`w-6 h-6 mx-auto mb-1.5 ${
                          role === r.value ? 'text-primary-600' : 'text-gray-400'
                        }`}
                      />
                      <p className={`text-sm font-medium ${
                        role === r.value ? 'text-primary-700' : 'text-gray-700'
                      }`}>
                        {r.label}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">{r.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="input-label">邮箱地址</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="请输入邮箱"
                    className="input pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="input-label">设置密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="请输入密码（至少6位）"
                    className="input pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="input-label">确认密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="请再次输入密码"
                    className="input pl-10"
                  />
                </div>
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button onClick={handleNext} className="btn-primary w-full py-3">
                下一步
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="input-label">姓名 / 昵称 *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="请输入姓名"
                    className="input pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="input-label">手机号码</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="请输入手机号"
                  className="input"
                />
              </div>

              <div>
                <label className="input-label">公司名称</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="请输入公司名称"
                  className="input"
                />
              </div>

              <div>
                <label className="input-label">职位</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  placeholder="请输入职位"
                  className="input"
                />
              </div>

              {role !== 'visitor' && (
                <div>
                  <label className="input-label">个人简介</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="简单介绍一下自己..."
                    rows={3}
                    className="input resize-none"
                  />
                </div>
              )}

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1"
                >
                  上一步
                </button>
                <button type="submit" className="btn-primary flex-1">
                  完成注册
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              已有账号？{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                立即登录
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
