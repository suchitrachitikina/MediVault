import React, { useState } from 'react';
import { Medication } from '../types';

interface AddMedicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMedication: (med: Medication) => void;
}

export const AddMedicationModal: React.FC<AddMedicationModalProps> = ({
  isOpen,
  onClose,
  onAddMedication,
}) => {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('1x Daily (Morning)');
  const [prescribedBy, setPrescribedBy] = useState('Dr. Sarah Jenkins');
  const [status, setStatus] = useState<'Active' | 'Short-term'>('Active');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim()) return;

    const newMed: Medication = {
      id: `med-${Date.now()}`,
      name: name.trim(),
      dosage: dosage.trim(),
      frequency,
      status,
      prescribedBy: prescribedBy.trim() || 'Dr. Sarah Jenkins',
      startDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      aiExplanation: notes.trim() || `Prescribed therapy for clinical maintenance. Taken as ${frequency}.`,
      takenToday: false,
      adherenceLogs: [false, false, false, false, false, false, false],
    };

    onAddMedication(newMed);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center pb-3 border-b border-[#edeef0]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">medication</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#191c1e]">Add Medication Entry</h3>
              <p className="text-[12px] text-[#737685]">Log active prescription or dosage</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#737685] hover:text-[#191c1e] p-1.5 rounded-lg hover:bg-[#edeef0]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[12px] font-bold text-[#434654] block mb-1">Medication Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Metformin, Lisinopril, Omeprazole"
              className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] outline-none focus:border-[#003d9b]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[12px] font-bold text-[#434654] block mb-1">Dosage</label>
              <input
                type="text"
                required
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="e.g. 500mg, 10ml"
                className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] outline-none focus:border-[#003d9b]"
              />
            </div>

            <div>
              <label className="text-[12px] font-bold text-[#434654] block mb-1">Schedule / Frequency</label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] outline-none focus:border-[#003d9b]"
              >
                <option value="1x Daily (Morning)">1x Daily (Morning)</option>
                <option value="1x Daily (Bedtime)">1x Daily (Bedtime)</option>
                <option value="2x Daily (Morning & Evening)">2x Daily</option>
                <option value="3x Daily (with meals)">3x Daily (with meals)</option>
                <option value="As needed (PRN)">As needed (PRN)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[12px] font-bold text-[#434654] block mb-1">Prescribed By</label>
              <input
                type="text"
                value={prescribedBy}
                onChange={(e) => setPrescribedBy(e.target.value)}
                placeholder="Doctor / Clinic"
                className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] outline-none focus:border-[#003d9b]"
              />
            </div>

            <div>
              <label className="text-[12px] font-bold text-[#434654] block mb-1">Course Type</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] outline-none focus:border-[#003d9b]"
              >
                <option value="Active">Active / Long-term</option>
                <option value="Short-term">Short-term course</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[12px] font-bold text-[#434654] block mb-1">Purpose / Notes</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. For blood pressure management, take with water."
              className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] outline-none focus:border-[#003d9b]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-[#edeef0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-semibold text-[#434654] hover:bg-[#edeef0] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-[13px] font-semibold bg-[#003d9b] text-white hover:bg-[#002d75] rounded-lg shadow-xs"
            >
              Add Medicine
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
