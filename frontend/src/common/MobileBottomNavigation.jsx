import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  BarChart3,
  CalendarDays,
  Settings,
  Users,
  LayoutDashboard,
  Building2,
  Store,
  Clock3,
  X,
  Share,
  PlusSquare,
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import './MobileBottomNavigation.css';

const roleMenus = {
  business_owner: [
    { label: 'Terminet', to: '/owner/my-schedules', icon: CalendarDays },
    { label: 'Punetoret', to: '/owner/employees-schedules', icon: Users },
    { label: 'Analitika', to: '/owner/analytics-dashboard', icon: BarChart3 },
    { label: 'Cilesimet', to: '/owner/settings', icon: Settings },
  ],
  employee: [
    { label: 'Sot', to: '/employee/dashboard', icon: LayoutDashboard },
    { label: 'Terminet', to: '/employee/appointments', icon: Clock3 },
    { label: 'Statistika', to: '/employee/stats', icon: BarChart3 },
    { label: 'Cilesimet', to: '/employee/settings', icon: Settings },
  ],
  admin: [
    { label: 'Dashboard', to: '/admin/adminDashboard', icon: LayoutDashboard },
    { label: 'Bizneset', to: '/admin/businesses', icon: Building2 },
    { label: 'Lista', to: '/admin/AdminBusinessList', icon: Store },
    { label: 'Cilesimet', to: '/admin/settings', icon: Settings },
  ],
};

const isIos = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export default function MobileBottomNavigation() {
  const { user } = useUser();
  const location = useLocation();
  const [showInstall, setShowInstall] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    setShowInstall(isIos() && !standalone);
  }, []);

  const role = user?.role;
  const items = roleMenus[role];
  const shouldShow =
    Boolean(items) &&
    ((role === 'business_owner' && location.pathname.startsWith('/owner')) ||
      (role === 'employee' && location.pathname.startsWith('/employee')) ||
      (role === 'admin' && location.pathname.startsWith('/admin')));

  if (!shouldShow) return null;

  return (
    <>
      {showInstall && (
        <button
          type="button"
          className="pwa-install-chip"
          onClick={() => setShowIosHelp(true)}
        >
          <PlusSquare size={16} />
          Shto ne Home Screen
        </button>
      )}

      {showIosHelp && (
        <div className="pwa-install-sheet" role="dialog" aria-modal="true">
          <button
            type="button"
            className="pwa-install-close"
            aria-label="Mbyll"
            onClick={() => setShowIosHelp(false)}
          >
            <X size={20} />
          </button>
          <div className="pwa-install-icon">P</div>
          <h2>Shto Planora-ne ne iPhone</h2>
          <p>Prek <Share size={16} /> Share, pastaj zgjidh <strong>Add to Home Screen</strong>.</p>
        </div>
      )}

      <nav className="mobile-bottom-navigation" aria-label="Navigimi mobil">
        {items.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `mobile-bottom-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={21} strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
