import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenQuickUpload: () => void;
  onOpenSettings: () => void;
  onOpenSupport: () => void;
  isMobileOpen?: boolean;
  setIsMobileOpen?: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenQuickUpload,
  onOpenSettings,
  onOpenSupport,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', fill: true },
    { id: 'records', label: 'Medical Records', icon: 'description', fill: false },
    { id: 'timeline', label: 'Timeline', icon: 'event_note', fill: false },
    { id: 'medicines', label: 'Medicines', icon: 'medication', fill: false },
    { id: 'visit-prep', label: 'Visit Prep', icon: 'stethoscope', fill: false },
    { id: 'shared', label: 'Shared Records', icon: 'folder_shared', fill: false },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    if (setIsMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-xs transition-opacity"
          onClick={() => setIsMobileOpen?.(false)}
        />
      )}

      <nav
        className={`fixed top-0 bottom-0 left-0 w-64 bg-[#f8f9fb] border-r border-[#c3c6d6] flex flex-col py-6 z-50 transition-transform duration-200 ease-in-out ${
          isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="px-6 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#003d9b] text-white flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[24px]" data-weight="fill">
                health_and_safety
              </span>
            </div>
            <div>
              <h1 className="text-[20px] font-bold leading-tight text-[#003d9b] tracking-tight">
                MediVault
              </h1>
              <p className="text-[12px] font-semibold tracking-wider text-[#434654] uppercase">
                Medical AI
              </p>
            </div>
          </div>
          {isMobileOpen && (
            <button
              onClick={() => setIsMobileOpen?.(false)}
              className="md:hidden p-1.5 text-[#434654] hover:bg-[#edeef0] rounded-lg"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          )}
        </div>

        {/* Quick Upload CTA Button */}
        <div className="px-6 mb-6">
          <button
            onClick={onOpenQuickUpload}
            className="w-full flex items-center justify-center gap-2 bg-[#003d9b] text-white py-2.5 px-4 rounded-full hover:bg-[#002d75] active:scale-[0.98] transition-all shadow-xs font-semibold text-[13px]"
          >
            <span className="material-symbols-outlined text-[18px]" data-weight="fill">
              upload
            </span>
            <span>Quick Upload</span>
          </button>
        </div>

        {/* Primary Nav Links */}
        <ul className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-lg text-left text-[14px] font-medium transition-all ${
                    isActive
                      ? 'text-[#003d9b] bg-[#0052cc]/10 border-r-4 border-[#003d9b] font-semibold'
                      : 'text-[#434654] hover:bg-[#e7e8ea] hover:text-[#191c1e]'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isActive ? 'text-[#003d9b]' : 'text-[#434654]'
                    }`}
                    data-weight={isActive ? 'fill' : 'regular'}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Footer Nav Links */}
        <ul className="mt-auto px-3 pt-4 border-t border-[#c3c6d6] space-y-1">
          <li>
            <button
              onClick={() => {
                onOpenSettings();
                setIsMobileOpen?.(false);
              }}
              className="w-full flex items-center gap-3.5 px-4 py-2 rounded-lg text-left text-[14px] font-medium text-[#434654] hover:bg-[#e7e8ea] transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">settings</span>
              <span>Settings</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onOpenSupport();
                setIsMobileOpen?.(false);
              }}
              className="w-full flex items-center gap-3.5 px-4 py-2 rounded-lg text-left text-[14px] font-medium text-[#434654] hover:bg-[#e7e8ea] transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">help</span>
              <span>Support</span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
};
