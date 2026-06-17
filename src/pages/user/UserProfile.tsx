
import { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  FileText,
  Edit2,
  Save,
  Camera,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function UserProfile() {
  const { currentUser, updateUser } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    company: currentUser?.company || '',
    position: currentUser?.position || '',
    bio: currentUser?.bio || '',
  });

  const handleSave = () => {
    if (currentUser) {
      updateUser(currentUser.id, formData);
      setIsEditing(false);
    }
  };

  if (!currentUser) {
    return <div className="p-8 text-center">请先登录</div>;
  }

  const roleLabels: Record<string, string> = {
    organizer: '主办方',
    exhibitor: '参展商',
    visitor: '参观者',
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">个人信息</h1>
          <p className="text-gray-500 text-sm">查看和管理您的个人资料</p>
        </div>
        <button
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className="btn-primary"
        >
          {isEditing ? (
            <>
              <Save className="w-4 h-4 mr-2" />
              保存
            </>
          ) : (
            <>
              <Edit2 className="w-4 h-4 mr-2" />
              编辑
            </>
          )}
        </button>
      </div>

      {/* Profile Card */}
      <div className="card overflow-hidden">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-primary-600 to-primary-700" />

        <div className="px-6 pb-6 -mt-12">
          {/* Avatar */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl border-4 border-white bg-white shadow-lg overflow-hidden">
                {currentUser.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary-100">
                    <User className="w-10 h-10 text-primary-600" />
                  </div>
                )}
              </div>
              <button className="absolute bottom-1 right-1 w-7 h-7 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="sm:pb-2">
              <h2 className="text-xl font-bold text-gray-900">
                {currentUser.name}
              </h2>
              <div className="flex items-center space-x-2 mt-1">
                <span className="badge-primary">{roleLabels[currentUser.role]}</span>
                {currentUser.position && (
                  <span className="text-sm text-gray-500">{currentUser.position}</span>
                )}
              </div>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="input-label flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>邮箱</span>
              </label>
              <input
                type="email"
                value={currentUser.email}
                disabled
                className="input bg-gray-50 text-gray-500"
              />
            </div>

            <div>
              <label className="input-label flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>手机号</span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                disabled={!isEditing}
                className={`input ${!isEditing && 'bg-gray-50 text-gray-500'}`}
                placeholder="请输入手机号"
              />
            </div>

            <div>
              <label className="input-label flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-gray-400" />
                <span>公司名称</span>
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                disabled={!isEditing}
                className={`input ${!isEditing && 'bg-gray-50 text-gray-500'}`}
                placeholder="请输入公司名称"
              />
            </div>

            <div>
              <label className="input-label flex items-center space-x-2">
                <Briefcase className="w-4 h-4 text-gray-400" />
                <span>职位</span>
              </label>
              <input
                type="text"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                disabled={!isEditing}
                className={`input ${!isEditing && 'bg-gray-50 text-gray-500'}`}
                placeholder="请输入职位"
              />
            </div>

            <div className="md:col-span-2">
              <label className="input-label flex items-center space-x-2">
                <FileText className="w-4 h-4 text-gray-400" />
                <span>个人简介</span>
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                disabled={!isEditing}
                rows={3}
                className={`input resize-none ${!isEditing && 'bg-gray-50 text-gray-500'}`}
                placeholder="介绍一下自己..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      {currentUser.role === 'visitor' && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: '名片数量', value: '12' },
            { label: '预约直播', value: '3' },
            { label: '展会参观', value: '8' },
          ].map((stat) => (
            <div key={stat.label} className="card p-5 text-center">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
