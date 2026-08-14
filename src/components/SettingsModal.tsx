import React, { useState } from 'react';
import { USER_AVATAR } from '../data/mockData';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [aiAnalysisEnabled, setAiAnalysisEnabled] = useState(true);
  const [autoRedactPii, setAutoRedactPii] = useState(true);
  const [biometricAuth, setBiometricAuth] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center pb-3 border-b border-[#edeef0]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">settings</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#191c1e]">Vault Settings</h3>
              <p className="text-[12px] text-[#737685]">Security, AI preferences, and account</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#737685] hover:text-[#191c1e] p-1.5 rounded-lg hover:bg-[#edeef0]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Profile Card */}
        <div className="p-3.5 bg-[#f8f9fb] rounded-xl border border-[#c3c6d6] flex items-center gap-3.5">
          <img
            src={USER_AVATAR}
            alt="Sarah Jenkins"
            className="w-12 h-12 rounded-full object-cover ring-2 ring-[#003d9b]/20"
          />
          <div>
            <h4 className="text-[15px] font-bold text-[#191c1e]">Sarah Jenkins</h4>
            <p className="text-[12px] text-[#737685]">sarah.jenkins@example.com</p>
            <span className="inline-block mt-0.5 text-[11px] font-semibold text-[#00687a] bg-[#6ae1ff]/20 px-2 py-0.2 rounded">
              Verified Medical Vault ID: #MV-892401
            </span>
          </div>
        </div>

        {/* Settings options */}
        <div className="space-y-3 text-[13px]">
          <h4 className="text-[12px] font-bold text-[#737685] uppercase tracking-wider">
            AI & Security Controls
          </h4>

          <label className="flex items-center justify-between p-3 bg-[#f8f9fb] rounded-xl border border-[#edeef0] cursor-pointer">
            <div>
              <p className="font-semibold text-[#191c1e]">AI Clinical Insights Engine</p>
              <p className="text-[11px] text-[#737685]">
                Extract structured lab values and clinical summaries
              </p>
            </div>
            <input
              type="checkbox"
              checked={aiAnalysisEnabled}
              onChange={(e) => setAiAnalysisEnabled(e.target.checked)}
              className="w-4 h-4 text-[#003d9b] rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-[#f8f9fb] rounded-xl border border-[#edeef0] cursor-pointer">
            <div>
              <p className="font-semibold text-[#191c1e]">Auto-Redact SSN & Billing Info</p>
              <p className="text-[11px] text-[#737685]">
                Remove sensitive non-clinical data from shared links
              </p>
            </div>
            <input
              type="checkbox"
              checked={autoRedactPii}
              onChange={(e) => setAutoRedactPii(e.target.checked)}
              className="w-4 h-4 text-[#003d9b] rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-[#f8f9fb] rounded-xl border border-[#edeef0] cursor-pointer">
            <div>
              <p className="font-semibold text-[#191c1e]">Biometric & Passkey Access</p>
              <p className="text-[11px] text-[#737685]">Require TouchID/FaceID before unlocking</p>
            </div>
            <input
              type="checkbox"
              checked={biometricAuth}
              onChange={(e) => setBiometricAuth(e.target.checked)}
              className="w-4 h-4 text-[#003d9b] rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-[#f8f9fb] rounded-xl border border-[#edeef0] cursor-pointer">
            <div>
              <p className="font-semibold text-[#191c1e]">Medication Refill Reminders</p>
              <p className="text-[11px] text-[#737685]">Send notification when supply reaches 7 days</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-4 h-4 text-[#003d9b] rounded"
            />
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-3 border-t border-[#edeef0]">
          <button
            onClick={onClose}
            className="px-5 py-2 text-[13px] font-semibold bg-[#003d9b] text-white hover:bg-[#002d75] rounded-lg shadow-xs"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
