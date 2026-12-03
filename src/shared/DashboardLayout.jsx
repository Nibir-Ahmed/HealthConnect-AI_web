import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import {
  HiOutlineHome,
  HiOutlineClipboardList,
  HiOutlineUserGroup,
  HiOutlineChatAlt2,
  HiOutlineFolder,
  HiOutlineCalendar,
  HiOutlineDocumentText,
  HiOutlineAdjustments,
  HiOutlineShieldCheck,
  HiOutlineUsers,
  HiOutlineNewspaper,
  HiOutlineExclamationCircle,
} from 'react-icons/hi';
import { useAuth } from '../modules/vault-auth/AuthContext';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const MOBILE_TABS = {
  patient: [
    { label: 'Home', to: '/patient/dashboard', icon: HiOutlineHome },
    { label: 'Symptoms', to: '/patient/diagnosis', icon: HiOutlineClipboardList },
    { label: 'Doctors', to: '/patient/doctors', icon: HiOutlineUserGroup },
    { label: 'Chat', to: '/patient/chat', icon: HiOutlineChatAlt2 },
    { label: 'Records', to: '/patient/vault', icon: HiOutlineFolder },
  ],
  doctor: [
    { label: 'Home', to: '/doctor/dashboard', icon: HiOutlineHome },
    { label: 'Queue', to: '/doctor/appointments', icon: HiOutlineCalendar },
    { label: 'Chat', to: '/doctor/chat', icon: HiOutlineChatAlt2 },
    { label: 'Rx', to: '/doctor/prescriptions', icon: HiOutlineDocumentText },
    { label: 'Settings', to: '/doctor/settings', icon: HiOutlineAdjustments },
  ],
  admin: [
    { label: 'Home', to: '/admin/dashboard', icon: HiOutlineHome },
    { label: 'Verify', to: '/admin/verifications', icon: HiOutlineShieldCheck },
    { label: 'Users', to: '/admin/users', icon: HiOutlineUsers },
    { label: 'Blogs', to: '/admin/blogs', icon: HiOutlineNewspaper },
    { label: 'Reports', to: '/admin/reports', icon: HiOutlineExclamationCircle },
  ],
};

const DashboardLayout = () => {
  const { role } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = MOBILE_TABS[role] || MOBILE_TABS.patient;

  return (
    <div className="min-h-screen flex bg-gray-50/50">
      <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar onOpenMenu={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 pb-24 md:pb-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Native-style Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.04)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors no-underline ${
                    isActive ? 'text-[#1E7A6E]' : 'text-gray-500 hover:text-gray-800'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`p-1.5 rounded-xl transition-colors ${
                        isActive ? 'bg-teal-50 text-[#1E7A6E]' : ''
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="truncate max-w-full leading-none">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default DashboardLayout;
