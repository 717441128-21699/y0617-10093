
import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-400 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">云展汇</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              专业的线上展销会平台，打破时空限制，连接全球商机。
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <span className="text-xs">微</span>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <span className="text-xs">博</span>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <span className="text-xs">抖</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">展会首页</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">热门展会</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">即将开始</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">历史展会</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">参展服务</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/register" className="hover:text-white transition-colors">参展商入驻</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">主办方合作</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">参观指南</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">帮助中心</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">联系我们</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>400-888-8888</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>contact@yunzhanhui.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>北京市朝阳区科技园区</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 text-center text-sm text-gray-500">
          <p>© 2024 云展汇. 保留所有权利. | 京ICP备XXXXXXXX号</p>
        </div>
      </div>
    </footer>
  );
}
