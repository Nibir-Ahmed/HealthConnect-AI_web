import { useState, useEffect } from 'react';
import { useAuth } from '../modules/vault-auth/AuthContext';
import db from './db';
import { HiOutlinePhone, HiOutlineMenu } from 'react-icons/hi';
import { resolveAvatar } from './avatar';

const TopBar = ({ onOpenMenu }) => {
  const { user, role } = useAuth();
  const [config, setConfig] = useState(() => db.get('system_config'));

  useEffect(() => {
    return db.subscribe('system_config', (latest) => {
      setConfig(latest || db.get('system_config'));
    });
  }, []);

  return (
    <header className="h-16 bg-white/95 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-30 gap-2">
      {/* Left: Mobile Menu Button + Role Context & Welcome */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        {onOpenMenu && (
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="md:hidden w-10 h-10 -ml-1.5 inline-flex items-center justify-center rounded-xl text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
          >
            <HiOutlineMenu className="w-6 h-6" />
          </button>
        )}
        <h2 className="text-sm sm:text-base font-bold text-gray-900 capitalize tracking-tight truncate">
          {role ? `${role} Portal` : 'HealthConnect AI'}
        </h2>
        <span className="hidden sm:inline-block text-xs text-gray-300">·</span>
        <p className="hidden sm:block text-xs text-gray-500 truncate">
          {user?.name || 'Welcome'}
        </p>
      </div>

      {/* Right: Emergency Hotline & Avatar */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <a
          href={`tel:${config?.emergencyPhone || '999'}`}
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs font-bold transition-all shadow-xs whitespace-nowrap"
          title="Emergency Ambulance Hotline"
        >
          <HiOutlinePhone className="w-4 h-4 text-red-600 shrink-0" />
          <span>SOS: {config?.emergencyPhone || '999'}</span>
        </a>

        {/* User Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-gray-100">
          <img
            src={resolveAvatar(user?.avatar, user?.name)}
            alt={user?.name || 'Avatar'}
            className="w-8 h-8 rounded-full object-cover border border-gray-200"
          />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
