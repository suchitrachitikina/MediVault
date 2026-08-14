import React, { useState } from 'react';
import { USER_AVATAR } from '../data/mockData';

interface HeaderProps {
  onToggleMobileMenu: () => void;
  onOpenEmergency: () => void;
  onOpenNotifications: () => void;
  unreadNotificationsCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectSearchRecord?: (recordId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleMobileMenu,
  onOpenEmergency,
  onOpenNotifications,
  unreadNotificationsCount,
  searchQuery,
  setSearchQuery,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="h-16 w-full px-4 md:px-8 bg-[#f8f9fb]/90 backdrop-blur-md border-b border-[#c3c6d6] sticky top-0 z-30 flex items-center justify-between transition-all">
      {/* Left section: Mobile Hamburger + Search Input */}
      <div className="flex items-center gap-3 md:gap-4 flex-1 max-w-xl">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-2 text-[#434654] hover:bg-[#edeef0] rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[24px]">menu</span>
        </button>

        {/* Global Search */}
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737685] text-[18px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search records, tests, doctors..."
            className="w-full pl-10 pr-4 py-2 bg-[#f3f4f6] border border-[#c3c6d6] rounded-full text-[14px] text-[#191c1e] placeholder-[#737685] focus:bg-white focus:border-[#003d9b] focus:ring-1 focus:ring-[#003d9b] outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737685] hover:text-[#191c1e]"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Right section: Action Icons & Profile */}
      <div className="flex items-center gap-2 md:gap-3 ml-4">
        {/* Notifications Button */}
        <button
          onClick={onOpenNotifications}
          className="p-2 rounded-full text-[#434654] hover:bg-[#edeef0] hover:text-[#003d9b] transition-colors relative"
          title="Notifications"
          aria-label="Notifications"
        >
          <span className="material-symbols-outlined text-[22px]">notifications</span>
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full ring-2 ring-white" />
          )}
        </button>

        {/* Emergency Medical ID trigger */}
        <button
          onClick={onOpenEmergency}
          className="p-2 rounded-full text-[#ba1a1a] hover:bg-[#ffdad6]/60 transition-colors group relative"
          title="Emergency Medical ID"
          aria-label="Emergency Medical ID"
        >
          <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">
            emergency
          </span>
          <span className="hidden lg:inline-block ml-1.5 text-[12px] font-bold text-[#ba1a1a] tracking-wide uppercase">
            Emergency
          </span>
        </button>

        {/* User Profile Avatar */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1 pl-1.5 rounded-full hover:bg-[#edeef0] transition-colors border border-[#c3c6d6]/60"
            aria-label="User Profile"
          >
            <img
              src={USER_AVATAR}
              alt="Sarah Jenkins"
              className="w-7 h-7 rounded-full object-cover ring-1 ring-[#c3c6d6]"
            />
            <span className="hidden sm:inline text-[13px] font-medium text-[#191c1e] pr-1.5">
              Sarah J.
            </span>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-[#c3c6d6] p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center gap-3 pb-3 border-b border-[#edeef0] px-1">
                <img
                  src={USER_AVATAR}
                  alt="Sarah Jenkins"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-[14px] font-semibold text-[#191c1e]">Sarah Jenkins</h4>
                  <p className="text-[12px] text-[#434654]">sarah.jenkins@example.com</p>
                </div>
              </div>
              <div className="pt-2 text-[12px] text-[#434654] space-y-1.5 px-1">
                <div className="flex justify-between py-1 border-b border-[#f3f4f6]">
                  <span>Blood Type:</span>
                  <span className="font-bold text-[#003d9b]">O+</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#f3f4f6]">
                  <span>Primary Physician:</span>
                  <span className="font-medium text-[#191c1e]">Dr. Robert Chen</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Vault Encryption:</span>
                  <span className="font-semibold text-[#00687a] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">lock</span> 256-bit AES
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
