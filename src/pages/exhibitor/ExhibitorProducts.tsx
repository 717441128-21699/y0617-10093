
import { useState, useMemo } from 'react';
import { Plus, Search, Edit, Trash2, Package, Eye, Check, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function ExhibitorProducts() {
  const { currentUser, booths, products, addProduct, updateProduct, deleteProduct } =
    useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const myBooths = useMemo(
    () => booths.filter((b) => b.exhibitorId === currentUser?.id && b.status === 'approved'),
    [booths, currentUser]
  );

  const myProducts = useMemo(
    () => products.filter((p) => myBooths.some((b) => b.id === p.boothId)),
    [products, myBooths]
  );

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return myProducts;
    return myProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [myProducts, searchQuery]);

  const [formData, setFormData] = useState({
    boothId: '',
    name: '',
    description: '',
    price: '',
    category: '',
    hasSample: false,
  });

  const handleOpenModal = (product?: any) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        boothId: product.boothId,
        name: product.name,
        description: product.description,
        price: product.price || '',
        category: product.category,
        hasSample: product.hasSample,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        boothId: myBooths[0]?.id || '',
        name: '',
        description: '',
        price: '',
        category: '',
        hasSample: false,
      });
    }
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
    } else {
      addProduct({
        ...formData,
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop'],
        viewCount: 0,
      });
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">产品管理</h1>
          <p className="text-gray-500 text-sm">管理您展示的产品</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          disabled={myBooths.length === 0}
          className="btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          添加产品
        </button>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索产品..."
            className="input pl-10"
          />
        </div>
      </div>

      {/* Product List */}
      {myBooths.length === 0 ? (
        <div className="card p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无摊位</h3>
          <p className="text-gray-500">请先申请摊位后再添加产品</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="card p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无产品</h3>
          <p className="text-gray-500 mb-4">点击上方按钮添加您的第一个产品</p>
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
                  分类
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  价格
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  浏览量
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  样品
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={product.images[0]}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500 line-clamp-1 max-w-xs">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-primary-600">
                    {product.price || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Eye className="w-4 h-4 text-gray-400" />
                      <span>{product.viewCount.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {product.hasSample ? (
                      <span className="badge-success flex items-center w-fit">
                        <Check className="w-3 h-3 mr-1" />
                        支持
                      </span>
                    ) : (
                      <span className="badge bg-gray-100 text-gray-500 flex items-center w-fit">
                        <X className="w-3 h-3 mr-1" />
                        不支持
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleOpenModal(product)}
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('确定删除此产品？')) {
                            deleteProduct(product.id);
                          }
                        }}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                {editingProduct ? '编辑产品' : '添加产品'}
              </h2>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-4">
              <div>
                <label className="input-label">所属摊位 *</label>
                <select
                  value={formData.boothId}
                  onChange={(e) =>
                    setFormData({ ...formData, boothId: e.target.value })
                  }
                  className="input"
                >
                  {myBooths.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.companyName} - {b.boothNumber}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="input-label">产品名称 *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="input"
                />
              </div>
              <div>
                <label className="input-label">产品分类</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="input"
                  placeholder="如：智能音箱"
                />
              </div>
              <div>
                <label className="input-label">产品价格</label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="input"
                  placeholder="如：￥599"
                />
              </div>
              <div>
                <label className="input-label">产品描述 *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  className="input resize-none"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="hasSample"
                  checked={formData.hasSample}
                  onChange={(e) =>
                    setFormData({ ...formData, hasSample: e.target.checked })
                  }
                  className="rounded text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="hasSample" className="text-sm text-gray-700">
                  支持样品申请
                </label>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="btn-secondary flex-1"
              >
                取消
              </button>
              <button onClick={handleSave} className="btn-primary flex-1">
                {editingProduct ? '保存' : '添加'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
