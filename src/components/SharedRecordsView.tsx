import React, { useState } from 'react';
import { SharedPermission, MedicalRecord } from '../types';

interface SharedRecordsViewProps {
  sharedLinks: SharedPermission[];
  records: MedicalRecord[];
  onRevokeLink: (id: string) => void;
  onOpenShareModal: () => void;
}

export const SharedRecordsView: React.FC<SharedRecordsViewProps> = ({
  sharedLinks,
  onRevokeLink,
  onOpenShareModal,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeLinks = sharedLinks.filter((l) => !l.isExpired);
  const verifiedProviders = sharedLinks.filter((l) => l.isVerified);

  const handleCopyLink = (item: SharedPermission) => {
    navigator.clipboard.writeText(`https://medivault.app/share/${item.secureToken}`);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold text-[#191c1e] tracking-tight">
            Secure Record Sharing
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#434654] mt-0.5">
            Control, track, and audit external access to your encrypted medical records
          </p>
        </div>
        <button
          onClick={onOpenShareModal}
          className="flex items-center gap-2 bg-[#003d9b] text-white px-4 py-2.5 rounded-lg font-semibold text-[13px] hover:bg-[#002d75] shadow-xs transition-all self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>+ Share New Record</span>
        </button>
      </div>

      {/* Privacy Dashboard Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl border border-[#c3c6d6] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#6ae1ff]/20 text-[#00687a] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">link</span>
          </div>
          <div>
            <h3 className="text-[26px] font-bold text-[#191c1e] leading-none">
              {activeLinks.length}
            </h3>
            <p className="text-[12px] font-semibold text-[#737685] mt-1 uppercase tracking-wider">
              Active Sharing Links
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#c3c6d6] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">local_hospital</span>
          </div>
          <div>
            <h3 className="text-[26px] font-bold text-[#191c1e] leading-none">
              {verifiedProviders.length}
            </h3>
            <p className="text-[12px] font-semibold text-[#737685] mt-1 uppercase tracking-wider">
              External Providers
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#c3c6d6] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#edeef0] text-[#737685] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">hourglass_empty</span>
          </div>
          <div>
            <h3 className="text-[26px] font-bold text-[#191c1e] leading-none">0</h3>
            <p className="text-[12px] font-semibold text-[#737685] mt-1 uppercase tracking-wider">
              Pending Requests
            </p>
          </div>
        </div>
      </div>

      {/* End-to-End Encrypted Banner */}
      <div className="bg-[#f0fdfa] border border-[#6ae1ff]/60 rounded-xl p-4 flex items-center justify-between gap-4 shadow-xs ai-glow">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#6ae1ff]/20 text-[#00687a] rounded-lg">
            <span className="material-symbols-outlined text-[24px]">lock</span>
          </div>
          <div>
            <h4 className="text-[14px] font-bold text-[#00687a]">
              End-to-End Encrypted Sharing
            </h4>
            <p className="text-[12px] text-[#434654] mt-0.5">
              All shared links utilize zero-knowledge client encryption. You can revoke access
              instantaneously at any time.
            </p>
          </div>
        </div>
        <span className="hidden md:inline-block text-[11px] font-bold uppercase tracking-wider bg-white text-[#00687a] px-3 py-1 rounded-full border border-[#6ae1ff]/50">
          AES-256 Enabled
        </span>
      </div>

      {/* Active Permissions Table */}
      <div className="bg-white rounded-xl border border-[#c3c6d6] overflow-hidden shadow-xs">
        <div className="p-5 border-b border-[#c3c6d6]/60 flex justify-between items-center bg-[#f8f9fb]">
          <h3 className="text-[16px] font-bold text-[#191c1e]">Active Permissions & Access Logs</h3>
          <span className="text-[12px] text-[#737685]">{sharedLinks.length} total entries</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#c3c6d6]/60 text-[11px] font-bold text-[#737685] uppercase tracking-wider bg-[#f3f4f6]/60">
                <th className="py-3 px-5">Recipient</th>
                <th className="py-3 px-5">Shared Items</th>
                <th className="py-3 px-5">Permissions</th>
                <th className="py-3 px-5">Expires</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d6]/50 text-[13px]">
              {sharedLinks.map((item) => (
                <tr key={item.id} className="hover:bg-[#f8f9fb] transition-colors">
                  {/* Recipient */}
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center font-bold text-[12px]">
                        {item.recipient.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-[#191c1e]">{item.recipient}</span>
                          {item.isVerified && (
                            <span
                              className="text-[#00687a] material-symbols-outlined text-[16px]"
                              title="Verified Doctor"
                            >
                              verified
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#737685]">{item.recipientRole}</span>
                      </div>
                    </div>
                  </td>

                  {/* Shared Items */}
                  <td className="py-4 px-5">
                    <div className="flex flex-wrap gap-1">
                      {item.sharedItems.map((s, idx) => (
                        <span
                          key={idx}
                          className="bg-[#edeef0] text-[#191c1e] px-2 py-0.5 rounded text-[11px] font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Permissions */}
                  <td className="py-4 px-5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        item.permission === 'Download'
                          ? 'bg-[#0052cc]/10 text-[#003d9b]'
                          : 'bg-[#e7e8ea] text-[#434654]'
                      }`}
                    >
                      {item.permission}
                    </span>
                  </td>

                  {/* Expires */}
                  <td className="py-4 px-5">
                    {item.isExpired ? (
                      <span className="text-[12px] font-semibold text-[#ba1a1a] flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">cancel</span>
                        Expired
                      </span>
                    ) : (
                      <span className="text-[12px] text-[#434654] font-medium">
                        {item.expiresInText}
                      </span>
                    )}
                  </td>

                  {/* Action */}
                  <td className="py-4 px-5 text-right space-x-2">
                    {!item.isExpired && (
                      <button
                        onClick={() => handleCopyLink(item)}
                        className="px-2.5 py-1 text-[12px] font-semibold text-[#003d9b] bg-[#0052cc]/10 hover:bg-[#0052cc]/20 rounded transition-colors inline-flex items-center gap-1"
                        title="Copy link"
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          {copiedId === item.id ? 'check' : 'content_copy'}
                        </span>
                        {copiedId === item.id ? 'Copied' : 'Link'}
                      </button>
                    )}
                    <button
                      onClick={() => onRevokeLink(item.id)}
                      className={`px-2.5 py-1 text-[12px] font-semibold rounded transition-colors ${
                        item.isExpired
                          ? 'text-[#737685] hover:bg-[#edeef0]'
                          : 'text-[#ba1a1a] bg-[#ffdad6]/40 hover:bg-[#ffdad6]'
                      }`}
                    >
                      {item.isExpired ? 'Remove' : 'Revoke'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
