import React from 'react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center pb-3 border-b border-[#edeef0]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#6ae1ff]/20 text-[#00687a] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">help</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#191c1e]">MediVault Help & Support</h3>
              <p className="text-[12px] text-[#737685]">Clinical data guidelines and FAQs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#737685] hover:text-[#191c1e] p-1.5 rounded-lg hover:bg-[#edeef0]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="space-y-3 text-[13px] max-h-96 overflow-y-auto">
          <div className="p-3.5 bg-[#f8f9fb] rounded-xl border border-[#edeef0]">
            <h4 className="font-bold text-[#191c1e] mb-1">How does AI document parsing work?</h4>
            <p className="text-[12px] text-[#434654] leading-relaxed">
              MediVault uses advanced multi-modal OCR to extract laboratory test codes, reference
              ranges, and diagnostic metrics from your PDF and image files, organizing them into a
              structured longitudinal timeline.
            </p>
          </div>

          <div className="p-3.5 bg-[#f8f9fb] rounded-xl border border-[#edeef0]">
            <h4 className="font-bold text-[#191c1e] mb-1">Is my medical data encrypted?</h4>
            <p className="text-[12px] text-[#434654] leading-relaxed">
              Yes. All health records and personal diagnostics are encrypted using industry standard
              AES-256 at rest and in transit. Temporary shared links expire automatically.
            </p>
          </div>

          <div className="p-3.5 bg-[#f8f9fb] rounded-xl border border-[#edeef0]">
            <h4 className="font-bold text-[#191c1e] mb-1">Can I print a summary for my doctor?</h4>
            <p className="text-[12px] text-[#434654] leading-relaxed">
              Yes! Navigate to the "Visit Prep" screen, select your recent tests and medications, and
              click "Print Report" or "Generate AI Summary".
            </p>
          </div>

          <div className="p-3.5 bg-[#ffdad6]/30 rounded-xl border border-[#ba1a1a]/30">
            <h4 className="font-bold text-[#ba1a1a] mb-1">Medical Disclaimer</h4>
            <p className="text-[12px] text-[#434654] leading-relaxed">
              MediVault is designed for record management and health communication assistance. It
              does not provide clinical diagnosis. Always consult a physician for urgent medical
              concerns.
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-[#edeef0]">
          <button
            onClick={onClose}
            className="px-5 py-2 text-[13px] font-semibold bg-[#003d9b] text-white hover:bg-[#002d75] rounded-lg shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
