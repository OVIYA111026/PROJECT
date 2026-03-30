import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import RoleSelectionScreen from './screens/RoleSelectionScreen';
import VolunteerDashboardScreen from './screens/VolunteerDashboardScreen';
import OrphanageDashboardScreen from './screens/OrphanageDashboardScreen';
import PostRequestScreen from './screens/PostRequestScreen';
import ViewRequestsScreen from './screens/ViewRequestsScreen';
import ApplicationsScreen from './screens/ApplicationsScreen';
import FoodDonationScreen from './screens/FoodDonationScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
        <Route path="/role-selection" element={<RoleSelectionScreen />} />
        <Route path="/forgot-password" element={<ForgotPasswordScreen />} />

        {/* Protected routes */}
        <Route
          path="/volunteer/dashboard"
          element={
            <PrivateRoute>
              <VolunteerDashboardScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/orphanage/dashboard"
          element={
            <PrivateRoute>
              <OrphanageDashboardScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/orphanage/post-request"
          element={
            <PrivateRoute>
              <PostRequestScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/volunteer/requests"
          element={
            <PrivateRoute>
              <ViewRequestsScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/volunteer/applications"
          element={
            <PrivateRoute>
              <ApplicationsScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/volunteer/donations"
          element={
            <PrivateRoute>
              <FoodDonationScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <PrivateRoute>
              <NotificationsScreen />
            </PrivateRoute>
          }
        />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
