import React from 'react';
import { MedicalRecord } from '../types';

interface RecordDetailModalProps {
  record: MedicalRecord | null;
  onClose: () => void;
  onShareRecord: (record: MedicalRecord) => void;
}

export const RecordDetailModal: React.FC<RecordDetailModalProps> = ({
  record,
  onClose,
  onShareRecord,
}) => {
  if (!record) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-6 border-b border-[#edeef0] flex items-start justify-between gap-4 bg-[#f8f9fb]">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[26px]">
                {record.category === 'Lab Report'
                  ? 'science'
                  : record.category === 'Scan'
                  ? 'vital_signs'
                  : record.category === 'Prescription'
                  ? 'medication'
                  : 'clinical_notes'}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-[20px] font-bold text-[#191c1e]">{record.title}</h3>
                {record.statusBadge && (
                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
                      record.statusBadge === 'Action Required' || record.statusBadge === 'High Values'
                        ? 'bg-[#ffdad6] text-[#ba1a1a]'
                        : 'bg-[#6ae1ff]/20 text-[#00687a]'
                    }`}
                  >
                    {record.statusBadge}
                  </span>
                )}
              </div>
              <p className="text-[13px] text-[#737685] mt-0.5">
                {record.date} • {record.provider} {record.doctor ? `• ${record.doctor}` : ''}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-[#737685] hover:text-[#191c1e] p-1.5 rounded-lg hover:bg-[#edeef0]"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* AI Clinical Summary */}
          <div className="bg-[#f0fdfa] border border-[#6ae1ff]/50 rounded-xl p-4.5 space-y-2 ai-glow">
            <div className="flex items-center gap-2 text-[#00687a]">
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
              <h4 className="text-[14px] font-bold uppercase tracking-wider">
                AI Clinical Interpretation
              </h4>
            </div>
            <p className="text-[13px] text-[#191c1e] leading-relaxed">{record.summary}</p>
          </div>

          {/* Full scan image if available */}
          {record.imageUrl && (
            <div className="space-y-2">
              <h4 className="text-[13px] font-bold text-[#191c1e] uppercase tracking-wider text-[#003d9b]">
                Diagnostic Scan Visual
              </h4>
              <div className="rounded-xl overflow-hidden border border-[#c3c6d6] bg-black">
                <img
                  src={record.imageUrl}
                  alt={record.title}
                  className="w-full max-h-72 object-contain"
                />
              </div>
            </div>
          )}

          {/* Clinical Parameters Table */}
          {record.metrics && record.metrics.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-[13px] font-bold text-[#191c1e] uppercase tracking-wider text-[#003d9b]">
                Clinical Parameters & Reference Ranges
              </h4>
              <div className="border border-[#c3c6d6] rounded-xl overflow-hidden">
                <table className="w-full text-left text-[13px] border-collapse">
                  <thead className="bg-[#f3f4f6] text-[11px] font-bold text-[#737685] uppercase">
                    <tr>
                      <th className="py-2.5 px-4">Test Component</th>
                      <th className="py-2.5 px-4">Result</th>
                      <th className="py-2.5 px-4">Reference Range</th>
                      <th className="py-2.5 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#c3c6d6]/50">
                    {record.metrics.map((m, idx) => (
                      <tr key={idx} className="hover:bg-[#f8f9fb]">
                        <td className="py-3 px-4 font-semibold text-[#191c1e]">{m.name}</td>
                        <td className="py-3 px-4 font-bold text-[#191c1e]">
                          {m.value} {m.unit}
                        </td>
                        <td className="py-3 px-4 text-[#737685]">
                          {m.referenceRange || 'Standard Range'}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${
                              m.status === 'high' || m.status === 'critical'
                                ? 'bg-[#ffdad6] text-[#ba1a1a]'
                                : m.status === 'low'
                                ? 'bg-[#ffeed4] text-[#8a5300]'
                                : 'bg-[#6ae1ff]/20 text-[#00687a]'
                            }`}
                          >
                            {m.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Full Notes / Report Text */}
          {record.fullContent && (
            <div className="space-y-2">
              <h4 className="text-[13px] font-bold text-[#191c1e] uppercase tracking-wider text-[#003d9b]">
                Physician & Lab Observations
              </h4>
              <p className="text-[13px] text-[#434654] bg-[#f8f9fb] p-4 rounded-xl border border-[#c3c6d6]/60 leading-relaxed">
                {record.fullContent}
              </p>
            </div>
          )}

          {/* Document metadata info */}
          <div className="pt-3 border-t border-[#edeef0] flex flex-wrap justify-between items-center text-[12px] text-[#737685]">
            <span>File: {record.fileName || `${record.title}.pdf`}</span>
            <span>Size: {record.fileSize || '1.8 MB'}</span>
            <span>Vault Security: 256-bit Encrypted</span>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-[#f8f9fb] border-t border-[#edeef0] flex items-center justify-between">
          <button
            onClick={() => onShareRecord(record)}
            className="px-4 py-2 text-[13px] font-semibold text-[#003d9b] bg-[#0052cc]/10 hover:bg-[#0052cc]/20 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">share</span>
            <span>Share with Doctor</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert(`Printing report for ${record.title}...`)}
              className="px-4 py-2 text-[13px] font-semibold text-[#434654] hover:bg-[#edeef0] rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">print</span>
              <span>Print</span>
            </button>
            <button
              onClick={() => alert(`Downloading ${record.fileName || record.title}...`)}
              className="px-5 py-2 text-[13px] font-semibold bg-[#003d9b] text-white hover:bg-[#002d75] rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Download Original</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
