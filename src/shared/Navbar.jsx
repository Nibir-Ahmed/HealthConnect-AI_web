import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { useAuth } from '../modules/vault-auth/AuthContext';
import logoIcon from '../assets/Images/logo_icon.jpg';

const Navbar = () => {
  const { user, role, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const portalPath =
    role === 'admin'
      ? '/admin/dashboard'
      : role === 'doctor'
        ? '/doctor/dashboard'
        : '/patient/dashboard';

  const portalLabel = role
    ? `${role.charAt(0).toUpperCase() + role.slice(1)} Portal`
    : 'Portal';

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 sm:gap-2.5 no-underline shrink-0"
          >
            <img
              src={logoIcon}
              alt="HealthConnect AI logo"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover shrink-0"
            />
            <span className="text-base sm:text-lg font-bold text-gray-900 tracking-tight whitespace-nowrap">
              HealthConnect AI
            </span>
          </Link>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/feedback"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5 transition-colors no-underline whitespace-nowrap"
            >
              Report Issue
            </Link>
            {user ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={logout}
                  className="text-sm font-medium text-gray-600 hover:text-red-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Log out
                </button>
                <Link
                  to={portalPath}
                  className="inline-flex items-center px-4 py-2 text-sm font-bold text-white rounded-full bg-[#1E7A6E] hover:bg-[#176359] transition-colors duration-200 hover:shadow-md active:scale-[0.98] whitespace-nowrap"
                >
                  Go to {portalLabel}
                </Link>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-1.5 transition-colors no-underline whitespace-nowrap"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center px-5 py-2 text-sm font-medium text-white rounded-full bg-[#1E7A6E] hover:bg-[#176359] transition-colors duration-200 hover:shadow-md active:scale-[0.98] whitespace-nowrap"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <Link
              to={user ? portalPath : '/register'}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-white rounded-full bg-[#1E7A6E] hover:bg-[#176359] transition-colors whitespace-nowrap"
            >
              {user ? 'Portal' : 'Get Started'}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <HiOutlineX className="w-6 h-6" />
              ) : (
                <HiOutlineMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1.5 shadow-lg">
          {user ? (
            <>
              <Link
                to={portalPath}
                onClick={() => setMenuOpen(false)}
                className="block w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E7A6E] bg-teal-50/70 no-underline"
              >
                Go to {portalLabel}
              </Link>
              <Link
                to="/feedback"
                onClick={() => setMenuOpen(false)}
                className="block w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 no-underline"
              >
                Report Issue
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  logout();
                }}
                className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 cursor-pointer"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-800 hover:bg-gray-50 no-underline"
              >
                Log in
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="block w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E7A6E] bg-teal-50/70 no-underline"
              >
                Create Account
              </Link>
              <Link
                to="/feedback"
                onClick={() => setMenuOpen(false)}
                className="block w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 no-underline"
              >
                Report Issue
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
