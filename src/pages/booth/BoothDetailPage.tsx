
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Phone,
  Globe,
  Play,
  MapPin,
  ShoppingBag,
  Send,
  MessageSquare,
  Star,
  Eye,
  Package,
  ChevronLeft,
  X,
  Check,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Product } from '../../types';

export default function BoothDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { booths, products, currentUser, sendCardRequest, cardExchanges, reviews, users } =
    useAppStore();

  const booth = booths.find((b) => b.id === id);
  const boothProducts = products.filter((p) => p.boothId === id);
  const boothReviews = reviews.filter((r) => r.boothId === id);

  const [activeTab, setActiveTab] = useState<'products' | 'about' | 'reviews'>('products');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCardModal, setShowCardModal] = useState(false);
  const [cardMessage, setCardMessage] = useState('');
  const [cardSent, setCardSent] = useState(false);
  const [showSampleModal, setShowSampleModal] = useState(false);
  const [sampleFormData, setSampleFormData] = useState<Record<string, string>>({});

  useEffect(() => {
    if (booth && booth.status === 'approved') {
      // 模拟访问计数增加
    }
  }, [booth]);

  if (!booth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">摊位不存在</p>
          <button onClick={() => navigate(-1)} className="btn-primary">
            返回
          </button>
        </div>
      </div>
    );
  }

  const exhibitor = users.find((u) => u.id === booth.exhibitorId);

  const hasExchangedCard = () => {
    if (!currentUser) return false;
    return cardExchanges.some(
      (c) =>
        c.status === 'accepted' &&
        ((c.fromUserId === currentUser.id && c.toUserId === booth.exhibitorId) ||
          (c.toUserId === currentUser.id && c.fromUserId === booth.exhibitorId))
    );
  };

  const handleSendCard = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    sendCardRequest(currentUser.id, booth.exhibitorId, booth.id, cardMessage);
    setCardSent(true);
    setTimeout(() => {
      setShowCardModal(false);
      setCardSent(false);
      setCardMessage('');
    }, 1500);
  };

  const handleSampleSubmit = (product: Product) => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    // 提交样品申请
    setShowSampleModal(false);
    setSampleFormData({});
    setSelectedProduct(null);
    alert('样品申请已提交！');
  };

  const avgRating =
    boothReviews.length > 0
      ? (boothReviews.reduce((sum, r) => sum + r.rating, 0) / boothReviews.length).toFixed(1)
      : 0;

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50">
      {/* Booth Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-gradient-to-br from-primary-700 to-primary-900">
        {booth.banner && (
          <img
            src={booth.banner}
            alt=""
            className="w-full h-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />

        <div className="absolute top-4 left-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-1 text-white/80 hover:text-white transition-colors bg-black/20 backdrop-blur-sm rounded-lg px-3 py-1.5"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm">返回</span>
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="flex items-end space-x-4">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-4 border-white bg-white shadow-xl overflow-hidden">
                  <img src={booth.logo} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="pb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {booth.companyName}
                  </h1>
                  <div className="flex items-center space-x-3 text-white/80 text-sm">
                    <span>摊位 {booth.boothNumber}</span>
                    <span>·</span>
                    <span>{booth.industry}</span>
                    {boothReviews.length > 0 && (
                      <>
                        <span>·</span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span>{avgRating}分</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {hasExchangedCard() ? (
                  <div className="flex items-center space-x-2 bg-green-500/20 text-green-300 px-4 py-2 rounded-lg">
                    <Check className="w-5 h-5" />
                    <span className="text-sm font-medium">名片已交换</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowCardModal(true)}
                    className="btn-accent"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    交换名片
                  </button>
                )}
                <button className="btn bg-white/10 text-white border border-white/30 hover:bg-white/20">
                  <Eye className="w-4 h-4 mr-2" />
                  {booth.visitCount.toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex space-x-1 bg-white border-b border-gray-200 mb-6 rounded-t-xl">
          {[
            { key: 'products', label: '产品展示', icon: Package },
            { key: 'about', label: '公司介绍', icon: ShoppingBag },
            { key: 'reviews', label: '观众评价', icon: Star },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center space-x-2 px-5 py-3 border-b-2 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.key === 'products' && (
                <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded-full">
                  {boothProducts.length}
                </span>
              )}
              {tab.key === 'reviews' && (
                <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded-full">
                  {boothReviews.length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'products' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {boothProducts.map((product) => (
                  <div
                    key={product.id}
                    className="card overflow-hidden group cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="aspect-square relative overflow-hidden bg-gray-100">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.hasSample && (
                        <div className="absolute top-2 right-2">
                          <span className="badge-accent">可申请样品</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-primary-600 font-bold">{product.price}</span>
                        <span className="text-xs text-gray-400 flex items-center space-x-1">
                          <Eye className="w-3 h-3" />
                          <span>{product.viewCount}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                {boothProducts.length === 0 && (
                  <div className="col-span-2 text-center py-12">
                    <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">暂无产品展示</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="card p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">公司介绍</h2>
                <p className="text-gray-600 leading-relaxed mb-6 whitespace-pre-line">
                  {booth.description}
                </p>

                {booth.videoUrl && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Play className="w-5 h-5 mr-2 text-primary-600" />
                      宣传视频
                    </h3>
                    <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden">
                      <iframe
                        src={booth.videoUrl}
                        title="宣传视频"
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">基本信息</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">所属行业</p>
                        <p className="text-gray-900 font-medium">{booth.industry}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                        <ShoppingBag className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">摊位号</p>
                        <p className="text-gray-900 font-medium">{booth.boothNumber}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {boothReviews.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Star className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">暂无评价</p>
                  </div>
                ) : (
                  boothReviews.map((review) => {
                    const visitor = users.find((u) => u.id === review.visitorId);
                    return (
                      <div key={review.id} className="card p-5">
                        <div className="flex items-start space-x-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                            {visitor?.avatar ? (
                              <img src={visitor.avatar} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-sm font-medium text-primary-600">
                                {visitor?.name?.[0] || '用'}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-gray-900">
                                {visitor?.name || '匿名用户'}
                              </p>
                              <div className="flex items-center space-x-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? 'text-yellow-400 fill-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-xs text-gray-500">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {review.content}
                        </p>
                        {review.response && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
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
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="card p-6">
              <h3 className="font-bold text-gray-900 mb-4">联系方式</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4.5 h-4.5 text-primary-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-500 text-xs">邮箱</p>
                    <p className="text-gray-900 truncate">{booth.contactEmail}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4.5 h-4.5 text-green-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-500 text-xs">电话</p>
                    <p className="text-gray-900">{booth.contactPhone}</p>
                  </div>
                </div>
                {booth.website && (
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-4.5 h-4.5 text-purple-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-gray-500 text-xs">官网</p>
                      <a
                        href={booth.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:underline truncate block"
                      >
                        {booth.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {exhibitor && (
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2">联系人</p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 overflow-hidden">
                      <img
                        src={exhibitor.avatar}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{exhibitor.name}</p>
                      <p className="text-xs text-gray-500">{exhibitor.position}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Stats Card */}
            <div className="card p-6 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
              <h3 className="font-bold mb-4">摊位数据</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold">{booth.visitCount.toLocaleString()}</p>
                  <p className="text-white/70 text-sm">总访问量</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{booth.productViewCount.toLocaleString()}</p>
                  <p className="text-white/70 text-sm">产品浏览</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{boothProducts.length}</p>
                  <p className="text-white/70 text-sm">展示产品</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{boothReviews.length}</p>
                  <p className="text-white/70 text-sm">观众评价</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="relative">
              <div className="aspect-video bg-gray-100">
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-[40vh] overflow-y-auto">
              <div className="flex items-start justify-between mb-3">
                <h2 className="text-xl font-bold text-gray-900">{selectedProduct.name}</h2>
                <span className="text-xl font-bold text-primary-600">
                  {selectedProduct.price}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-2">{selectedProduct.category}</p>
              <p className="text-gray-600 leading-relaxed mb-4">
                {selectedProduct.description}
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-5">
                <span className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{selectedProduct.viewCount.toLocaleString()} 浏览</span>
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowSampleModal(true);
                  }}
                  disabled={!selectedProduct.hasSample}
                  className={`flex-1 ${
                    selectedProduct.hasSample
                      ? 'btn-primary'
                      : 'btn bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {selectedProduct.hasSample ? '申请样品' : '暂不提供样品'}
                </button>
                <button
                  onClick={() => setShowCardModal(true)}
                  className="btn-outline flex-1"
                >
                  <Send className="w-4 h-4 mr-2" />
                  发送名片
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Card Exchange Modal */}
      {showCardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">交换名片</h2>
                <button
                  onClick={() => {
                    setShowCardModal(false);
                    setCardSent(false);
                    setCardMessage('');
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>

            {cardSent ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">名片已发送</h3>
                <p className="text-gray-500 text-sm">等待对方确认后即可获取联系方式</p>
              </div>
            ) : (
              <div className="p-6">
                {currentUser ? (
                  <>
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl mb-5">
                      <div className="w-12 h-12 rounded-full bg-primary-100 overflow-hidden">
                        {currentUser.avatar ? (
                          <img
                            src={currentUser.avatar}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="w-full h-full flex items-center justify-center text-primary-600 font-medium">
                            {currentUser.name?.[0]}
                          </span>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{currentUser.name}</p>
                        <p className="text-sm text-gray-500">{currentUser.position}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="input-label">留言（选填）</label>
                      <textarea
                        value={cardMessage}
                        onChange={(e) => setCardMessage(e.target.value)}
                        placeholder="简单介绍一下自己..."
                        rows={3}
                        className="input resize-none"
                      />
                    </div>

                    <button onClick={handleSendCard} className="btn-primary w-full">
                      发送名片请求
                    </button>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-gray-500 mb-4">请先登录后再交换名片</p>
                    <Link to="/login" className="btn-primary">
                      去登录
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sample Request Modal */}
      {showSampleModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">申请样品</h2>
                <button
                  onClick={() => {
                    setShowSampleModal(false);
                    setSampleFormData({});
                  }}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl mb-5">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                  <img
                    src={selectedProduct.images[0]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-gray-900 truncate">{selectedProduct.name}</p>
                  <p className="text-sm text-primary-600">{selectedProduct.price}</p>
                </div>
              </div>

              {(selectedProduct.sampleFormFields?.length || 0) > 0 ? (
                <div className="space-y-4">
                  {selectedProduct.sampleFormFields?.map((field) => (
                    <div key={field.name}>
                      <label className="input-label">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          value={sampleFormData[field.name] || ''}
                          onChange={(e) =>
                            setSampleFormData({
                              ...sampleFormData,
                              [field.name]: e.target.value,
                            })
                          }
                          className="input resize-none"
                          rows={3}
                          required={field.required}
                        />
                      ) : field.type === 'select' ? (
                        <select
                          value={sampleFormData[field.name] || ''}
                          onChange={(e) =>
                            setSampleFormData({
                              ...sampleFormData,
                              [field.name]: e.target.value,
                            })
                          }
                          className="input"
                          required={field.required}
                        >
                          <option value="">请选择</option>
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          value={sampleFormData[field.name] || ''}
                          onChange={(e) =>
                            setSampleFormData({
                              ...sampleFormData,
                              [field.name]: e.target.value,
                            })
                          }
                          className="input"
                          required={field.required}
                        />
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="input-label">姓名 *</label>
                    <input
                      type="text"
                      value={sampleFormData.name || ''}
                      onChange={(e) =>
                        setSampleFormData({ ...sampleFormData, name: e.target.value })
                      }
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label className="input-label">联系电话 *</label>
                    <input
                      type="tel"
                      value={sampleFormData.phone || ''}
                      onChange={(e) =>
                        setSampleFormData({ ...sampleFormData, phone: e.target.value })
                      }
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label className="input-label">收货地址 *</label>
                    <textarea
                      value={sampleFormData.address || ''}
                      onChange={(e) =>
                        setSampleFormData({ ...sampleFormData, address: e.target.value })
                      }
                      className="input resize-none"
                      rows={2}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    setShowSampleModal(false);
                    setSampleFormData({});
                  }}
                  className="btn-secondary flex-1"
                >
                  取消
                </button>
                <button
                  onClick={() => handleSampleSubmit(selectedProduct)}
                  className="btn-primary flex-1"
                >
                  提交申请
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
