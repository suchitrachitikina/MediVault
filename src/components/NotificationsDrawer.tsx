import React from 'react';
import { AppNotification } from '../types';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onSelectNotification: (notif: AppNotification) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onSelectNotification,
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-50 backdrop-blur-xs" onClick={onClose} />
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 border-b border-[#edeef0] flex items-center justify-between bg-[#f8f9fb]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#003d9b] text-[22px]">
              notifications
            </span>
            <h3 className="text-[16px] font-bold text-[#191c1e]">Clinical Notifications</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#737685] hover:text-[#191c1e] p-1.5 rounded-lg hover:bg-[#edeef0]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Actions bar */}
        <div className="px-4 py-2 bg-[#f3f4f6] flex justify-between items-center text-[12px]">
          <span className="text-[#737685]">
            {notifications.filter((n) => !n.read).length} unread alerts
          </span>
          <button
            onClick={onMarkAllAsRead}
            className="text-[#003d9b] font-semibold hover:underline"
          >
            Mark all read
          </button>
        </div>

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#edeef0]">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => onSelectNotification(n)}
              className={`p-4 cursor-pointer hover:bg-[#f8f9fb] transition-colors flex gap-3 ${
                !n.read ? 'bg-[#0052cc]/5' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  n.type === 'alert'
                    ? 'bg-[#ffdad6] text-[#ba1a1a]'
                    : n.type === 'prescription'
                    ? 'bg-[#d1f2e8] text-[#00684a]'
                    : 'bg-[#6ae1ff]/20 text-[#00687a]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {n.type === 'alert'
                    ? 'priority_high'
                    : n.type === 'prescription'
                    ? 'medication'
                    : 'info'}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-[13px] font-bold text-[#191c1e]">{n.title}</h4>
                  <span className="text-[11px] text-[#737685]">{n.timeAgo}</span>
                </div>
                <p className="text-[12px] text-[#434654] mt-0.5 leading-snug">{n.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#edeef0] bg-[#f8f9fb] text-center">
          <p className="text-[11px] text-[#737685]">MediVault Alert System • Real-Time Health Updates</p>
        </div>
      </div>
    </>
  );
};
