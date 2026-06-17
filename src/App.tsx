
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import DashboardLayout from '@/components/layout/DashboardLayout';

import HomePage from '@/pages/home/HomePage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ExhibitionDetailPage from '@/pages/exhibition/ExhibitionDetailPage';
import VirtualHallPage from '@/pages/exhibition/VirtualHallPage';
import BoothDetailPage from '@/pages/booth/BoothDetailPage';

import OrganizerDashboard from '@/pages/organizer/OrganizerDashboard';
import OrganizerExhibitions from '@/pages/organizer/OrganizerExhibitions';
import OrganizerLive from '@/pages/organizer/OrganizerLive';

import ExhibitorDashboard from '@/pages/exhibitor/ExhibitorDashboard';
import ExhibitorBooth from '@/pages/exhibitor/ExhibitorBooth';
import ExhibitorProducts from '@/pages/exhibitor/ExhibitorProducts';
import ExhibitorCards from '@/pages/exhibitor/ExhibitorCards';
import ExhibitorSamples from '@/pages/exhibitor/ExhibitorSamples';

import UserProfile from '@/pages/user/UserProfile';
import UserCards from '@/pages/user/UserCards';
import UserAppointments from '@/pages/user/UserAppointments';
import UserReviews from '@/pages/user/UserReviews';

import { useAppStore } from './store/useAppStore';

function ProtectedRoute({ children, requiredRole }: { children: React.ReactNode; requiredRole?: string }) {
  const { currentUser } = useAppStore();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main layout routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/exhibition/:id" element={<ExhibitionDetailPage />} />
          <Route path="/exhibition/:id/hall" element={<VirtualHallPage />} />
          <Route path="/booth/:id" element={<BoothDetailPage />} />
        </Route>

        {/* Organizer Dashboard */}
        <Route
          path="/organizer"
          element={
            <ProtectedRoute requiredRole="organizer">
              <DashboardLayout role="organizer" />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/organizer/dashboard" replace />} />
          <Route path="dashboard" element={<OrganizerDashboard />} />
          <Route path="exhibitions" element={<OrganizerExhibitions />} />
          <Route path="exhibitions/:id" element={<div className="card p-8"><h2 className="text-xl font-bold mb-4">展会详情管理</h2><p className="text-gray-500">展会详情管理页面（开发中）</p></div>} />
          <Route path="live" element={<OrganizerLive />} />
          <Route path="exhibitors" element={<div className="card p-8"><h2 className="text-xl font-bold mb-4">参展商管理</h2><p className="text-gray-500">参展商管理页面（开发中）</p></div>} />
          <Route path="analytics" element={<div className="card p-8"><h2 className="text-xl font-bold mb-4">数据分析</h2><p className="text-gray-500">数据分析页面（开发中）</p></div>} />
        </Route>

        {/* Exhibitor Dashboard */}
        <Route
          path="/exhibitor"
          element={
            <ProtectedRoute requiredRole="exhibitor">
              <DashboardLayout role="exhibitor" />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/exhibitor/dashboard" replace />} />
          <Route path="dashboard" element={<ExhibitorDashboard />} />
          <Route path="booth" element={<ExhibitorBooth />} />
          <Route path="products" element={<ExhibitorProducts />} />
          <Route path="cards" element={<ExhibitorCards />} />
          <Route path="samples" element={<ExhibitorSamples />} />
          <Route path="reviews" element={<div className="card p-8"><h2 className="text-xl font-bold mb-4">评价管理</h2><p className="text-gray-500">评价管理页面（开发中）</p></div>} />
        </Route>

        {/* User Profile */}
        <Route
          path="/user"
          element={
            <ProtectedRoute>
              <DashboardLayout role="visitor" />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/user/profile" replace />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="cards" element={<UserCards />} />
          <Route path="appointments" element={<UserAppointments />} />
          <Route path="reviews" element={<UserReviews />} />
          <Route path="settings" element={<div className="card p-8"><h2 className="text-xl font-bold mb-4">账号设置</h2><p className="text-gray-500">账号设置页面（开发中）</p></div>} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
