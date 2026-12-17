import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import MobileBottomNavigation from "./MobileBottomNavigation";

const Wishlist = lazy(() => import("../components/wishlist/script/Wishlist"));
const BookingApp = lazy(() => import("../components/appointments/scripts/BookingApp"));
const BarberDiscovery = lazy(() => import("../components/appointments/scripts/BarberDiscovery"));
const PlanoraLanding = lazy(() => import("../landing/planoraLanding"));
const Login = lazy(() => import("../components/login"));
const Logout = lazy(() => import("../components/logout"));
const AdminDashboard = lazy(() => import("../components/admin/script/AdminDashboard"));
const BusinessList = lazy(() => import("../components/admin/script/BusinessList"));
const BusinessDashboard = lazy(() => import("../components/admin/script/BusinessDashboard"));
const CreateBusiness = lazy(() => import("../components/admin/script/CreateBusiness"));
const AddEmployee = lazy(() => import("../components/admin/script/AddEmployee"));
const Register = lazy(() => import("../components/Register"));
const AdminBusinessList = lazy(() => import("../components/admin/script/AdminBusinessList"));
const NotFound = lazy(() => import("../components/script/NotFound"));
const AdminSidebar = lazy(() => import("../components/admin/script/AdminSidebar"));
const BusinessEmployees = lazy(() => import("../components/admin/script/BusinessEmployees"));
const SendEmail = lazy(() => import("../components/admin/script/SendEmail"));
const AdminAnalyticsDashboard = lazy(() => import("../components/admin/script/AdminAnalyticsDashboard"));
const OwnerAnalyticsDashboard = lazy(() => import("../components/business/script/OwnerAnalyticsDashboard"));
const EmployeesSchedule = lazy(() => import("../components/business/script/EmployeesSchedule"));
const MySchedule = lazy(() => import("../components/business/script/MySchedule"));
const OwnerSidebar = lazy(() => import("../components/business/script/OwnerSidebar"));
const ManageSchedule = lazy(() => import("../components/business/script/ManageSchedule"));
const ManageServices = lazy(() => import("../components/business/script/ManageServices"));
const EmployeeAppointments = lazy(() => import("../components/employees/script/EmployeeAppointments"));
const EmployeeDashboard = lazy(() => import("../components/employees/script/EmployeeDashboard"));
const EmployeeSidebar = lazy(() => import("../components/employees/script/EmployeeSidebar"));
const EmployeeStats = lazy(() => import("../components/employees/script/EmployeeStats"));
const ForgotPassword = lazy(() => import("../components/ForgotPassword"));
const ResetPassword = lazy(() => import("../components/ResetPassword"));
const AppointmentConfirmed = lazy(() => import("../components/appointments/scripts/AppointmentConfirmed"));
const AdminBusinessConfig = lazy(() => import("../components/admin/script/AdminBusinessConfig"));
const AdminBusinessVisits = lazy(() => import("../components/admin/script/AdminBusinessVisits"));
const AdminCreateCategory = lazy(() => import("../components/admin/script/AdminCreateCategory"));
const OwnerSettings = lazy(() => import("../components/settings/OwnerSettings"));
const AdminSettings = lazy(() => import("../components/settings/AdminSettings"));
const EmployeeSettings = lazy(() => import("../components/settings/EmployeeSettings"));
const AdminGlobalServices = lazy(() => import("../components/admin/script/AdminGlobalServices"));

const RouteFallback = () => (
  <div style={{
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8fafc",
    color: "#475569",
    fontFamily: "Manrope, system-ui, sans-serif",
    fontSize: "0.95rem",
  }}>
    Duke ngarkuar...
  </div>
);

function Header() {
  return (
    <Router>
      <MobileBottomNavigation />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* --- PUBLIC --- */}
          <Route path="/" element={<PlanoraLanding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/barberdiscovery" element={<BarberDiscovery />} />
          <Route path="/appointment/:id" element={<AppointmentConfirmed />} />
          <Route path="/:shopSlug/:employeeSlug" element={<BookingApp />} />

          {/* --- PROTECTED: USER --- */}
          <Route element={<ProtectedRoute allowedRoles={["user", "admin", "business_owner"]} />}>
            <Route path="/wishlist" element={<Wishlist />} />
          </Route>

          {/* --- PROTECTED: ADMIN --- */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin/adminDashboard" element={<AdminDashboard />} />
            <Route path="/admin/businesses" element={<BusinessList />} />
            <Route path="/admin/business/:businessId" element={<BusinessDashboard />} />
            <Route path="/admin/business/:businessId/add-employee" element={<AddEmployee />} />
            <Route path="/admin/create-business/:userId" element={<CreateBusiness />} />
            <Route path="/admin/AdminBusinessList" element={<AdminBusinessList />} />
            <Route path="/admin/AdminSideBar" element={<AdminSidebar />} />
            <Route path="/admin/employees/:businessId/employees" element={<BusinessEmployees />} />
            <Route path="/admin/send-email" element={<SendEmail />} />
            <Route path="/admin/admin-analytics-dashboard" element={<AdminAnalyticsDashboard />} />
            <Route path="/admin/business/:businessId/config" element={<AdminBusinessConfig />} />
            <Route path="/admin/visits" element={<AdminBusinessVisits />} />
            <Route path="/admin/categories" element={<AdminCreateCategory />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            <Route path="/admin/global-services" element={<AdminGlobalServices />} />
          </Route>

          {/* --- PROTECTED: BUSINESS OWNER --- */}
          <Route element={<ProtectedRoute allowedRoles={["business_owner", "admin"]} />}>
            <Route path="/owner/analytics-dashboard" element={<OwnerAnalyticsDashboard />} />
            <Route path="/owner/employees-schedules" element={<EmployeesSchedule />} />
            <Route path="/owner/my-schedules" element={<MySchedule />} />
            <Route path="/owner/side-bar" element={<OwnerSidebar />} />
            <Route path="/owner/manage-schedule" element={<ManageSchedule />} />
            <Route path="/owner/manage-services" element={<ManageServices />} />
            <Route path="/owner/settings" element={<OwnerSettings />} />
          </Route>

          {/* --- PROTECTED: EMPLOYEE --- */}
          <Route element={<ProtectedRoute allowedRoles={["employee", "admin"]} />}>
            <Route path="/employee/appointments" element={<EmployeeAppointments />} />
            <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
            <Route path="/employee/side-bar" element={<EmployeeSidebar />} />
            <Route path="/employee/stats" element={<EmployeeStats />} />
            <Route path="/employee/settings" element={<EmployeeSettings />} />
          </Route>

          {/* /:shopSlug — must stay last among real routes */}
          <Route path="/:shopSlug" element={<BookingApp />} />

          {/* --- 404 --- */}
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default Header;
