
import { useState, useMemo } from 'react';
import {
  FileText,
  Clock,
  Check,
  Truck,
  XCircle,
  Package,
  Search,
  Eye,
  MessageSquare,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function ExhibitorSamples() {
  const { currentUser, booths, products, sampleRequests, users, updateSampleRequest } =
    useAppStore();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [remark, setRemark] = useState('');

  const myBooths = useMemo(
    () => booths.filter((b) => b.exhibitorId === currentUser?.id),
    [booths, currentUser]
  );

  const myRequests = useMemo(
    () =>
      sampleRequests.filter((r) => myBooths.some((b) => b.id === r.boothId)),
    [sampleRequests, myBooths]
  );

  const filteredRequests = useMemo(() => {
    let requests = myRequests;
    if (activeTab !== 'all') {
      requests = requests.filter((r) => r.status === activeTab);
    }
    if (searchQuery) {
      requests = requests.filter((r) => {
        const product = products.find((p) => p.id === r.productId);
        const visitor = users.find((u) => u.id === r.visitorId);
        return (
          product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          visitor?.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      });
    }
    return requests;
  }, [myRequests, activeTab, searchQuery, products, users]);

  const statusMap: Record<string, { label: string; icon: any; className: string }> = {
    pending: { label: '待处理', icon: Clock, className: 'text-yellow-600 bg-yellow-50' },
    processing: { label: '处理中', icon: Package, className: 'text-blue-600 bg-blue-50' },
    shipped: { label: '已发货', icon: Truck, className: 'text-purple-600 bg-purple-50' },
    completed: { label: '已完成', icon: Check, className: 'text-green-600 bg-green-50' },
    rejected: { label: '已拒绝', icon: XCircle, className: 'text-red-600 bg-red-50' },
  };

  const tabs = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '待处理' },
    { key: 'processing', label: '处理中' },
    { key: 'shipped', label: '已发货' },
    { key: 'completed', label: '已完成' },
  ];

  const handleUpdateStatus = (id: string, status: string) => {
    updateSampleRequest(id, { status: status as any, remark });
    setSelectedRequest(null);
    setRemark('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">样品申请</h1>
        <p className="text-gray-500 text-sm">处理参观者的样品申请</p>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap gap-1 bg-gray-100 p-1 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索申请..."
            className="input pl-9 py-2 text-sm"
          />
        </div>
      </div>

      {/* Request List */}
      {filteredRequests.length === 0 ? (
        <div className="card p-12 text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无样品申请</h3>
          <p className="text-gray-500">参观者的样品申请会显示在这里</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  产品
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  申请人
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  申请时间
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  状态
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRequests.map((request) => {
                const product = products.find((p) => p.id === request.productId);
                const visitor = users.find((u) => u.id === request.visitorId);
                const status = statusMap[request.status];
                return (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100">
                          {product?.images?.[0] && (
                            <img
                              src={product.images[0]}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">
                            {product?.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {visitor?.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`badge ${status.className} flex items-center w-fit`}
                      >
                        <status.icon className="w-3 h-3 mr-1.5" />
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedRequest(request);
                          setRemark(request.remark || '');
                        }}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center justify-end ml-auto"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        查看
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">样品申请详情</h2>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)] space-y-5">
              {/* Product Info */}
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-white">
                  {products.find((p) => p.id === selectedRequest.productId)?.images?.[0] && (
                    <img
                      src={products.find((p) => p.id === selectedRequest.productId)!.images[0]}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {products.find((p) => p.id === selectedRequest.productId)?.name}
                  </p>
                  <span
                    className={`badge ${
                      statusMap[selectedRequest.status].className
                    } flex items-center w-fit mt-1`}
                  >
                    {statusMap[selectedRequest.status].label}
                  </span>
                </div>
              </div>

              {/* Applicant Info */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">申请人信息</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="text-gray-500">姓名：</span>
                    {users.find((u) => u.id === selectedRequest.visitorId)?.name}
                  </p>
                </div>
              </div>

              {/* Form Data */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">申请信息</h3>
                <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-sm">
                  {Object.entries(selectedRequest.formData).map(([key, value]) => (
                    <div key={key}>
                      <span className="text-gray-500">{key}：</span>
                      <span className="text-gray-700">{String(value) || '-'}</span>
                    </div>
                  ))}
                  {Object.keys(selectedRequest.formData).length === 0 && (
                    <p className="text-gray-500">暂无额外信息</p>
                  )}
                </div>
              </div>

              {/* Remark */}
              {selectedRequest.status !== 'completed' &&
                selectedRequest.status !== 'rejected' && (
                  <div>
                    <label className="input-label flex items-center space-x-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>处理备注</span>
                    </label>
                    <textarea
                      value={remark}
                      onChange={(e) => setRemark(e.target.value)}
                      rows={2}
                      className="input resize-none text-sm"
                      placeholder="输入处理备注..."
                    />
                  </div>
                )}

              {selectedRequest.remark && (
                <div className="p-3 bg-primary-50 rounded-lg">
                  <p className="text-xs text-primary-600 font-medium mb-1">处理备注</p>
                  <p className="text-sm text-primary-700">{selectedRequest.remark}</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-100">
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSelectedRequest(null);
                    setRemark('');
                  }}
                  className="btn-secondary flex-1"
                >
                  关闭
                </button>
                {selectedRequest.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleUpdateStatus(selectedRequest.id, 'rejected')}
                      className="btn bg-red-50 text-red-600 hover:bg-red-100"
                    >
                      拒绝
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedRequest.id, 'processing')}
                      className="btn-primary"
                    >
                      开始处理
                    </button>
                  </>
                )}
                {selectedRequest.status === 'processing' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedRequest.id, 'shipped')}
                    className="btn-primary flex-1"
                  >
                    标记已发货
                  </button>
                )}
                {selectedRequest.status === 'shipped' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedRequest.id, 'completed')}
                    className="btn-primary flex-1"
                  >
                    标记完成
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
