import React, { useState } from 'react';
import { MedicalRecord, SharedPermission } from '../types';

interface ShareRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  records: MedicalRecord[];
  initialSelectedRecord?: MedicalRecord | null;
  onAddSharedLink: (link: SharedPermission) => void;
}

export const ShareRecordModal: React.FC<ShareRecordModalProps> = ({
  isOpen,
  onClose,
  records,
  initialSelectedRecord,
  onAddSharedLink,
}) => {
  const [recipient, setRecipient] = useState('');
  const [role, setRole] = useState('Consulting Physician');
  const [permission, setPermission] = useState<'View Only' | 'Download'>('Download');
  const [expiry, setExpiry] = useState('3 days');
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialSelectedRecord ? [initialSelectedRecord.id] : [records[0]?.id || '']
  );
  const [passwordProtect, setPasswordProtect] = useState(false);
  const [password, setPassword] = useState('');
  const [createdUrl, setCreatedUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleSelectRecord = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleCreateShare = () => {
    if (!recipient.trim()) return;

    const token = `mv_sec_${Math.random().toString(36).substring(2, 12)}`;
    const selectedRecordNames = records
      .filter((r) => selectedIds.includes(r.id))
      .map((r) => r.title);

    const newLink: SharedPermission = {
      id: `share-${Date.now()}`,
      recipient,
      recipientRole: role,
      isVerified: role.toLowerCase().includes('doctor') || role.toLowerCase().includes('physician'),
      sharedItems: selectedRecordNames.length > 0 ? selectedRecordNames : ['All Records'],
      permission,
      expiresInText: `in ${expiry}`,
      isExpired: false,
      secureToken: token,
      createdDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    };

    onAddSharedLink(newLink);
    setCreatedUrl(`https://medivault.app/share/${token}`);
  };

  const handleReset = () => {
    setCreatedUrl(null);
    setRecipient('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center pb-3 border-b border-[#edeef0]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#6ae1ff]/20 text-[#00687a] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">share</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#191c1e]">Share Records Securely</h3>
              <p className="text-[12px] text-[#737685]">Generate encrypted time-limited access link</p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="text-[#737685] hover:text-[#191c1e] p-1.5 rounded-lg hover:bg-[#edeef0]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {createdUrl ? (
          <div className="space-y-4 text-center py-4">
            <div className="w-14 h-14 rounded-full bg-[#d1f2e8] text-[#00684a] flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[32px]">check_circle</span>
            </div>
            <h4 className="text-[16px] font-bold text-[#191c1e]">Encrypted Link Generated!</h4>
            <p className="text-[12px] text-[#434654]">
              Share this link with {recipient}. Access is authorized for {expiry}.
            </p>
            <div className="p-3 bg-[#f8f9fb] border border-[#c3c6d6] rounded-xl flex items-center justify-between text-[13px]">
              <code className="text-[#003d9b] font-mono truncate">{createdUrl}</code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(createdUrl);
                  alert('Link copied to clipboard!');
                }}
                className="ml-2 px-3 py-1 bg-[#003d9b] text-white rounded-lg text-[12px] font-semibold shrink-0"
              >
                Copy Link
              </button>
            </div>
            <button
              onClick={handleReset}
              className="w-full py-2.5 bg-[#edeef0] text-[#191c1e] rounded-xl font-semibold text-[13px] hover:bg-[#e7e8ea]"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-[12px] font-bold text-[#434654] block mb-1">
                Recipient Name or Clinic
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="e.g. Dr. Sarah Jenkins, Mayo Clinic"
                className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] focus:border-[#003d9b] outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[12px] font-bold text-[#434654] block mb-1">Role / Affiliation</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] focus:border-[#003d9b] outline-none"
                >
                  <option value="Consulting Physician">Consulting Physician</option>
                  <option value="Hospital Admissions">Hospital Admissions</option>
                  <option value="Primary Care Provider">Primary Care Provider</option>
                  <option value="Family Member">Family Member</option>
                </select>
              </div>

              <div>
                <label className="text-[12px] font-bold text-[#434654] block mb-1">Link Expiration</label>
                <select
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] focus:border-[#003d9b] outline-none"
                >
                  <option value="12 hours">12 hours</option>
                  <option value="24 hours">24 hours</option>
                  <option value="3 days">3 days</option>
                  <option value="7 days">7 days</option>
                  <option value="30 days">30 days</option>
                </select>
              </div>
            </div>

            {/* Permission mode */}
            <div>
              <label className="text-[12px] font-bold text-[#434654] block mb-1">Permission Level</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                  <input
                    type="radio"
                    name="perm"
                    checked={permission === 'Download'}
                    onChange={() => setPermission('Download')}
                    className="text-[#003d9b]"
                  />
                  <span>Download & View Full Files</span>
                </label>
                <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                  <input
                    type="radio"
                    name="perm"
                    checked={permission === 'View Only'}
                    onChange={() => setPermission('View Only')}
                    className="text-[#003d9b]"
                  />
                  <span>View Only (Watermarked)</span>
                </label>
              </div>
            </div>

            {/* Select Records to Share */}
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-[#434654] block">
                Select Medical Records to Include ({selectedIds.length})
              </label>
              <div className="max-h-36 overflow-y-auto space-y-1.5 p-2 bg-[#f8f9fb] rounded-xl border border-[#c3c6d6]">
                {records.map((r) => (
                  <label
                    key={r.id}
                    className="flex items-center gap-2 text-[12px] p-1.5 hover:bg-white rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(r.id)}
                      onChange={() => toggleSelectRecord(r.id)}
                      className="text-[#003d9b] rounded"
                    />
                    <span className="font-semibold text-[#191c1e]">{r.title}</span>
                    <span className="text-[#737685]">({r.category})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Optional password protection */}
            <div className="pt-2 border-t border-[#edeef0]">
              <label className="flex items-center gap-2 text-[12px] font-semibold text-[#434654] cursor-pointer">
                <input
                  type="checkbox"
                  checked={passwordProtect}
                  onChange={(e) => setPasswordProtect(e.target.checked)}
                  className="rounded text-[#003d9b]"
                />
                <span>Add Passcode Protection</span>
              </label>
              {passwordProtect && (
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Set 6-digit access PIN"
                  className="mt-2 w-full p-2 bg-white border border-[#c3c6d6] rounded-lg text-[13px] outline-none focus:border-[#003d9b]"
                />
              )}
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-[#edeef0]">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-[13px] font-semibold text-[#434654] hover:bg-[#edeef0] rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateShare}
                disabled={!recipient.trim()}
                className="px-5 py-2 text-[13px] font-semibold bg-[#003d9b] text-white hover:bg-[#002d75] rounded-lg shadow-xs disabled:opacity-50"
              >
                Generate Secure Link
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
