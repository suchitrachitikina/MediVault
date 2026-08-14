import React, { useState } from 'react';
import { Medication } from '../types';

interface MedicinesViewProps {
  medications: Medication[];
  onToggleMedication: (medId: string) => void;
  onOpenAddMedication: () => void;
  onDeleteMedication?: (medId: string) => void;
}

export const MedicinesView: React.FC<MedicinesViewProps> = ({
  medications,
  onToggleMedication,
  onOpenAddMedication,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'active' | 'past'>('all');
  const [showFullHistory, setShowFullHistory] = useState(false);

  const activeMeds = medications.filter(
    (m) => m.status === 'Active' || m.status === 'Short-term'
  );
  const pastMeds = medications.filter((m) => m.status === 'Past');

  const displayedActive = filterType === 'past' ? [] : activeMeds;
  const displayedPast = filterType === 'active' ? [] : pastMeds;

  // Calculate adherence percentage
  const totalLogs = activeMeds.reduce(
    (acc, m) => acc + (m.adherenceLogs ? m.adherenceLogs.length : 0),
    0
  );
  const positiveLogs = activeMeds.reduce(
    (acc, m) => acc + (m.adherenceLogs ? m.adherenceLogs.filter(Boolean).length : 0),
    0
  );
  const adherencePercent = totalLogs > 0 ? Math.round((positiveLogs / totalLogs) * 100) : 92;

  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold text-[#191c1e] tracking-tight">
            Your Medicines
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#434654] mt-0.5">
            Track active dosages, schedules, adherence, and medication history
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Filter button */}
          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="bg-white border border-[#c3c6d6] text-[#434654] text-[13px] font-medium rounded-lg px-3 py-2 outline-none cursor-pointer hover:bg-[#edeef0]"
            >
              <option value="all">All Medicines</option>
              <option value="active">Active Only</option>
              <option value="past">Past / Completed</option>
            </select>
          </div>

          <button
            onClick={onOpenAddMedication}
            className="flex items-center gap-2 bg-[#003d9b] text-white px-4 py-2 rounded-lg font-semibold text-[13px] hover:bg-[#002d75] shadow-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>+ Add Manual Entry</span>
          </button>
        </div>
      </div>

      {/* Medical Safety Notice */}
      <div className="bg-[#ffdad6]/40 border border-[#ba1a1a]/30 rounded-xl p-4 flex items-start gap-3 text-[#ba1a1a]">
        <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5">warning</span>
        <p className="text-[13px] leading-relaxed text-[#191c1e]">
          <strong className="text-[#ba1a1a]">Medical Safety Notice:</strong> Never adjust
          medication dosages or stop taking prescribed medication without consulting your healthcare
          provider. Contact your prescribing doctor for refill authorization.
        </p>
      </div>

      {/* Main Grid: Left List (8 cols), Right Sidebar Widgets (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Active Prescriptions List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-bold text-[#191c1e]">Active Prescriptions</h3>
            <span className="text-[12px] font-semibold text-[#737685]">
              {activeMeds.length} active
            </span>
          </div>

          {displayedActive.length === 0 && (
            <div className="bg-white rounded-xl border border-[#c3c6d6] p-8 text-center">
              <p className="text-[14px] text-[#434654]">No active medications match filter.</p>
            </div>
          )}

          {displayedActive.map((med) => (
            <div
              key={med.id}
              className="bg-white rounded-xl border border-[#c3c6d6] p-5 shadow-xs hover:border-[#003d9b]/40 transition-all space-y-3"
            >
              {/* Top Row: Name, Dosage, Status */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">medication</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-[16px] font-bold text-[#191c1e]">{med.name}</h4>
                      <span className="bg-[#edeef0] text-[#191c1e] px-2 py-0.5 rounded text-[12px] font-semibold">
                        {med.dosage}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#737685]">{med.frequency}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${
                      med.status === 'Active'
                        ? 'bg-[#d1f2e8] text-[#00684a]'
                        : 'bg-[#ffeed4] text-[#8a5300]'
                    }`}
                  >
                    {med.status}
                  </span>
                  <button
                    onClick={() => onToggleMedication(med.id)}
                    className={`px-3 py-1 rounded-lg text-[12px] font-semibold flex items-center gap-1.5 transition-all ${
                      med.takenToday
                        ? 'bg-[#00687a] text-white'
                        : 'bg-[#f3f4f6] text-[#434654] border border-[#c3c6d6] hover:bg-[#edeef0]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {med.takenToday ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    <span>{med.takenToday ? 'Taken Today' : 'Mark as Taken'}</span>
                  </button>
                </div>
              </div>

              {/* AI Information Pill */}
              {med.aiExplanation && (
                <div className="bg-[#f0fdfa] border border-[#6ae1ff]/40 rounded-lg p-3 flex items-start gap-2.5 text-[12px] text-[#00687a]">
                  <span className="material-symbols-outlined text-[16px] shrink-0 mt-0.5">
                    auto_awesome
                  </span>
                  <p className="leading-relaxed">
                    <strong className="font-semibold text-[#00687a]">AI Info:</strong>{' '}
                    {med.aiExplanation}
                  </p>
                </div>
              )}

              {/* Metadata Details */}
              <div className="pt-2 border-t border-[#edeef0] flex flex-wrap items-center justify-between text-[12px] text-[#737685] gap-2">
                <div className="flex items-center gap-4 flex-wrap">
                  <span>Prescribed by: <strong className="text-[#191c1e]">{med.prescribedBy}</strong></span>
                  <span>Started: <strong className="text-[#191c1e]">{med.startDate}</strong></span>
                  {med.endDate && (
                    <span>End date: <strong className="text-[#ba1a1a]">{med.endDate}</strong></span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] text-[#737685]">Weekly Adherence:</span>
                  <div className="flex gap-1">
                    {(med.adherenceLogs || [true, true, true, true, true, false, true]).map(
                      (done, idx) => (
                        <span
                          key={idx}
                          className={`w-2.5 h-2.5 rounded-full ${
                            done ? 'bg-[#00684a]' : 'bg-[#c3c6d6]'
                          }`}
                          title={`Day ${idx + 1}: ${done ? 'Taken' : 'Missed'}`}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Adherence & History Widgets */}
        <div className="lg:col-span-4 space-y-6">
          {/* Adherence Tracking Widget */}
          <div className="bg-white rounded-xl border border-[#c3c6d6] p-6 shadow-xs space-y-4">
            <h3 className="text-[18px] font-bold text-[#191c1e]">Adherence Tracking</h3>

            <div className="flex items-center justify-center py-2">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* SVG Progress Circle */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-[#edeef0]"
                    strokeWidth="9"
                    fill="none"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-[#00687a]"
                    strokeWidth="9"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 * (1 - adherencePercent / 100)}
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[30px] font-bold text-[#191c1e] leading-none">
                    {adherencePercent}%
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737685] mt-1">
                    Weekly Goal
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[13px] text-[#434654] text-center">
              Great job! Based on self-reported logs, you took your medication on time 6 out of 7
              days this week.
            </p>

            <div className="grid grid-cols-7 gap-1 pt-2 border-t border-[#edeef0]">
              {daysOfWeek.map((day, idx) => (
                <div key={idx} className="text-center">
                  <span className="text-[11px] text-[#737685] font-semibold">{day}</span>
                  <div
                    className={`w-6 h-6 rounded-full mx-auto mt-1 flex items-center justify-center text-[10px] font-bold text-white ${
                      idx === 5 ? 'bg-[#c3c6d6]' : 'bg-[#00687a]'
                    }`}
                  >
                    {idx === 5 ? '–' : '✓'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Past Medications Card */}
          <div className="bg-white rounded-xl border border-[#c3c6d6] p-6 shadow-xs space-y-3">
            <h3 className="text-[18px] font-bold text-[#191c1e]">Past Medications</h3>

            <div className="space-y-2.5">
              {displayedPast.slice(0, 3).map((med) => (
                <div
                  key={med.id}
                  className="p-3 bg-[#f8f9fb] rounded-lg border border-[#edeef0] text-[13px]"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-semibold text-[#191c1e]">
                        {med.name} {med.dosage}
                      </h5>
                      <p className="text-[12px] text-[#737685]">{med.prescribedBy}</p>
                    </div>
                    <span className="text-[11px] bg-[#edeef0] text-[#737685] px-2 py-0.5 rounded font-medium">
                      Ended {med.endDate || '2023'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowFullHistory(true)}
              className="w-full text-center text-[13px] font-semibold text-[#003d9b] hover:underline pt-2"
            >
              View full history ({pastMeds.length} past prescriptions) →
            </button>
          </div>
        </div>
      </div>

      {/* History Modal */}
      {showFullHistory && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-[#edeef0]">
              <h3 className="text-[18px] font-bold text-[#191c1e]">Medication History</h3>
              <button
                onClick={() => setShowFullHistory(false)}
                className="text-[#737685] hover:text-[#191c1e] p-1"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto space-y-3">
              {pastMeds.map((med) => (
                <div key={med.id} className="p-3 bg-[#f8f9fb] rounded-xl border border-[#c3c6d6]">
                  <h4 className="font-bold text-[#191c1e]">
                    {med.name} ({med.dosage})
                  </h4>
                  <p className="text-[12px] text-[#434654] mt-1">{med.aiExplanation}</p>
                  <div className="flex justify-between items-center text-[11px] text-[#737685] mt-2 pt-2 border-t border-[#edeef0]">
                    <span>Prescribed: {med.startDate}</span>
                    <span>Completed: {med.endDate}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowFullHistory(false)}
              className="w-full py-2 bg-[#003d9b] text-white rounded-lg font-semibold text-[13px]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
