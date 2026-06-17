
import { useState, useMemo } from 'react';
import {
  Save,
  Upload,
  Plus,
  Trash2,
  Image as ImageIcon,
  Video,
  Mail,
  Phone,
  Globe,
  Building2,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function ExhibitorBooth() {
  const { currentUser, booths, updateBooth, addBooth } = useAppStore();

  const myBooths = useMemo(
    () => booths.filter((b) => b.exhibitorId === currentUser?.id),
    [booths, currentUser]
  );

  const [selectedBoothId, setSelectedBoothId] = useState(
    myBooths.length > 0 ? myBooths[0].id : ''
  );

  const currentBooth = myBooths.find((b) => b.id === selectedBoothId);

  const [formData, setFormData] = useState({
    companyName: currentBooth?.companyName || '',
    description: currentBooth?.description || '',
    contactEmail: currentBooth?.contactEmail || '',
    contactPhone: currentBooth?.contactPhone || '',
    website: currentBooth?.website || '',
    videoUrl: currentBooth?.videoUrl || '',
    industry: currentBooth?.industry || '',
  });

  const handleBoothChange = (boothId: string) => {
    setSelectedBoothId(boothId);
    const booth = myBooths.find((b) => b.id === boothId);
    if (booth) {
      setFormData({
        companyName: booth.companyName,
        description: booth.description,
        contactEmail: booth.contactEmail,
        contactPhone: booth.contactPhone,
        website: booth.website || '',
        videoUrl: booth.videoUrl || '',
        industry: booth.industry,
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (currentBooth) {
      updateBooth(currentBooth.id, formData);
      alert('保存成功！');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">摊位配置</h1>
        <p className="text-gray-500 text-sm">配置您的虚拟摊位信息</p>
      </div>

      {myBooths.length === 0 ? (
        <div className="card p-12 text-center">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无摊位</h3>
          <p className="text-gray-500 mb-4">您还没有申请任何展会摊位</p>
          <button className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            去申请摊位
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Booth List */}
          <div className="lg:col-span-1">
            <div className="card p-4">
              <h3 className="font-semibold text-gray-900 mb-3">我的摊位</h3>
              <div className="space-y-2">
                {myBooths.map((booth) => {
                  const statusMap = {
                    approved: { label: '已通过', className: 'badge-success' },
                    pending: { label: '审核中', className: 'badge-warning' },
                    rejected: { label: '已拒绝', className: 'badge-danger' },
                  };
                  return (
                    <button
                      key={booth.id}
                      onClick={() => handleBoothChange(booth.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedBoothId === booth.id
                          ? 'bg-primary-50 border border-primary-200'
                          : 'bg-gray-50 border border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-white flex-shrink-0">
                          <img
                            src={booth.logo}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-gray-900 text-sm truncate">
                            {booth.companyName}
                          </p>
                          <div className="flex items-center space-x-1 mt-0.5">
                            <span className="text-xs text-gray-500">
                              #{booth.boothNumber}
                            </span>
                            <span className={statusMap[booth.status].className}>
                              {statusMap[booth.status].label}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {currentBooth && currentBooth.status === 'approved' ? (
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-lg text-gray-900">基本信息</h2>
                  <button onClick={handleSave} className="btn-primary">
                    <Save className="w-4 h-4 mr-2" />
                    保存更改
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="input-label">公司名称 *</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="input-label">所属行业</label>
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      className="input"
                    >
                      <option value="智能家居">智能家居</option>
                      <option value="智能制造">智能制造</option>
                      <option value="智能穿戴">智能穿戴</option>
                      <option value="新能源">新能源</option>
                      <option value="其他">其他</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="input-label">公司简介 *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={4}
                      className="input resize-none"
                    />
                  </div>

                  {/* Logo Upload */}
                  <div>
                    <label className="input-label">公司Logo</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary-300 transition-colors cursor-pointer">
                      <ImageIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">点击上传 Logo</p>
                      <p className="text-xs text-gray-400 mt-1">建议尺寸 200x200px</p>
                    </div>
                  </div>

                  {/* Banner Upload */}
                  <div>
                    <label className="input-label">摊位Banner</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary-300 transition-colors cursor-pointer">
                      <ImageIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">点击上传 Banner</p>
                      <p className="text-xs text-gray-400 mt-1">建议尺寸 800x300px</p>
                    </div>
                  </div>

                  {/* Video */}
                  <div className="md:col-span-2">
                    <label className="input-label flex items-center space-x-2">
                      <Video className="w-4 h-4 text-gray-400" />
                      <span>宣传视频链接</span>
                    </label>
                    <input
                      type="url"
                      name="videoUrl"
                      value={formData.videoUrl}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="input"
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      支持 YouTube、Bilibili 等视频平台链接
                    </p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-4">联系方式</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="input-label flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span>联系邮箱 *</span>
                      </label>
                      <input
                        type="email"
                        name="contactEmail"
                        value={formData.contactEmail}
                        onChange={handleChange}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="input-label flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>联系电话 *</span>
                      </label>
                      <input
                        type="tel"
                        name="contactPhone"
                        value={formData.contactPhone}
                        onChange={handleChange}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="input-label flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-gray-400" />
                        <span>官方网站</span>
                      </label>
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="https://..."
                        className="input"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card p-12 text-center">
                <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  摊位待审核
                </h3>
                <p className="text-gray-500">
                  您的摊位申请正在审核中，审核通过后即可配置摊位信息
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
