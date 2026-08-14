import React, { useState } from 'react';
import { MedicalRecord, RecordCategory } from '../types';

interface MedicalRecordsViewProps {
  records: MedicalRecord[];
  onSelectRecord: (record: MedicalRecord) => void;
  onOpenQuickUpload: () => void;
  onShareRecord: (record: MedicalRecord) => void;
  onDeleteRecord: (recordId: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const MedicalRecordsView: React.FC<MedicalRecordsViewProps> = ({
  records,
  onSelectRecord,
  onOpenQuickUpload,
  onShareRecord,
  onDeleteRecord,
  searchQuery,
  setSearchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Records');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    'All Records',
    'Lab Reports',
    'Prescriptions',
    'Scans',
    'Consultations',
  ];

  const filteredRecords = records.filter((rec) => {
    // Category filter
    if (selectedCategory === 'Lab Reports' && rec.category !== 'Lab Report') return false;
    if (selectedCategory === 'Prescriptions' && rec.category !== 'Prescription') return false;
    if (selectedCategory === 'Scans' && rec.category !== 'Scan') return false;
    if (selectedCategory === 'Consultations' && rec.category !== 'Consultation' && rec.category !== 'Vaccination') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = rec.title.toLowerCase().includes(q);
      const matchProvider = rec.provider.toLowerCase().includes(q);
      const matchDoctor = rec.doctor?.toLowerCase().includes(q);
      const matchSummary = rec.summary.toLowerCase().includes(q);
      const matchTags = rec.tags.some((t) => t.toLowerCase().includes(q));
      return matchTitle || matchProvider || matchDoctor || matchSummary || matchTags;
    }
    return true;
  });

  const getCategoryIcon = (cat: RecordCategory) => {
    switch (cat) {
      case 'Lab Report':
        return 'science';
      case 'Scan':
        return 'vital_signs';
      case 'Prescription':
        return 'medication';
      case 'Consultation':
        return 'clinical_notes';
      case 'Vaccination':
        return 'vaccines';
      default:
        return 'description';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Action Required':
        return 'bg-[#ffdad6] text-[#ba1a1a] border border-[#ba1a1a]/20';
      case 'High Values':
        return 'bg-[#ffdad6] text-[#ba1a1a] border border-[#ba1a1a]/20';
      case 'Stable':
        return 'bg-[#d1f2e8] text-[#00684a] border border-[#00684a]/20';
      case 'All normal':
        return 'bg-[#6ae1ff]/20 text-[#00687a] border border-[#00687a]/20';
      default:
        return 'bg-[#e7e8ea] text-[#434654]';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold text-[#191c1e] tracking-tight">
            Medical Records
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#434654] mt-0.5">
            View and manage your longitudinal health data
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Switcher */}
          <div className="flex items-center bg-[#edeef0] p-1 rounded-lg border border-[#c3c6d6]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-[#003d9b] shadow-xs'
                  : 'text-[#737685] hover:text-[#191c1e]'
              }`}
              title="Grid View"
            >
              <span className="material-symbols-outlined text-[20px]">grid_view</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-[#003d9b] shadow-xs'
                  : 'text-[#737685] hover:text-[#191c1e]'
              }`}
              title="List View"
            >
              <span className="material-symbols-outlined text-[20px]">view_list</span>
            </button>
          </div>

          {/* Upload Button */}
          <button
            onClick={onOpenQuickUpload}
            className="flex items-center gap-2 bg-[#003d9b] text-white px-4 py-2 rounded-lg font-semibold text-[13px] hover:bg-[#002d75] shadow-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Upload Document</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full hide-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-[#003d9b] text-white shadow-xs'
                    : 'bg-white text-[#434654] border border-[#c3c6d6] hover:bg-[#edeef0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Local Search Filter */}
        <div className="relative w-full lg:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#737685] text-[18px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search records, tests, doctors..."
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] placeholder-[#737685] focus:outline-none focus:border-[#003d9b]"
          />
        </div>
      </div>

      {/* Empty State */}
      {filteredRecords.length === 0 && (
        <div className="bg-white rounded-xl border border-[#c3c6d6] p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#f3f4f6] text-[#737685] flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[28px]">folder_off</span>
          </div>
          <h3 className="text-[16px] font-semibold text-[#191c1e]">No medical records found</h3>
          <p className="text-[13px] text-[#434654] max-w-md mx-auto">
            Try adjusting your search criteria or category filter, or upload a new record to your vault.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All Records');
              setSearchQuery('');
            }}
            className="text-[13px] font-semibold text-[#003d9b] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Grid Mode View */}
      {viewMode === 'grid' && filteredRecords.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecords.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-xl border border-[#c3c6d6] overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-[#003d9b]/40 transition-all group"
            >
              <div className="p-5 flex-1">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]">
                        {getCategoryIcon(rec.category)}
                      </span>
                    </div>
                    <div>
                      <h3
                        onClick={() => onSelectRecord(rec)}
                        className="text-[15px] font-bold text-[#191c1e] leading-snug group-hover:text-[#003d9b] transition-colors cursor-pointer"
                      >
                        {rec.title}
                      </h3>
                      <p className="text-[12px] text-[#737685]">
                        {rec.date} • {rec.category}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onSelectRecord(rec)}
                    className="text-[#737685] hover:text-[#191c1e] p-1 rounded"
                    title="Options"
                  >
                    <span className="material-symbols-outlined text-[20px]">more_vert</span>
                  </button>
                </div>

                {/* Scan Image Preview if present */}
                {rec.imageUrl && (
                  <div
                    onClick={() => onSelectRecord(rec)}
                    className="mb-3 rounded-lg overflow-hidden border border-[#c3c6d6] h-36 bg-black relative group/img cursor-pointer"
                  >
                    <img
                      src={rec.imageUrl}
                      alt={rec.title}
                      className="w-full h-full object-cover opacity-90 group-hover/img:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2.5">
                      <span className="text-[11px] text-white font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">visibility</span>
                        Click to view full scan
                      </span>
                    </div>
                  </div>
                )}

                {/* Dosage block for prescriptions */}
                {rec.dosageInfo && (
                  <div className="mb-3 p-3 bg-[#f8f9fb] rounded-lg border border-[#c3c6d6]/60 text-[12px] space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[#737685]">Dosage:</span>
                      <span className="font-semibold text-[#191c1e]">
                        {rec.dosageInfo.dosage}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#737685]">Refills:</span>
                      <span className="font-semibold text-[#00687a]">
                        {rec.dosageInfo.refillsRemaining} remaining
                      </span>
                    </div>
                    <p className="text-[#434654] italic pt-1 border-t border-[#c3c6d6]/40">
                      "{rec.dosageInfo.instructions}"
                    </p>
                  </div>
                )}

                {/* AI Summary Box */}
                <div
                  onClick={() => onSelectRecord(rec)}
                  className="bg-[#f8f9fb] p-3 rounded-lg border border-[#6ae1ff]/40 mb-3 cursor-pointer hover:bg-white transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-[#00687a] mb-1">
                    <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      AI Summary
                    </span>
                  </div>
                  <p className="text-[12px] text-[#434654] leading-relaxed line-clamp-3">
                    {rec.summary}
                  </p>
                </div>

                {/* Tags & Badges */}
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="px-2 py-0.5 bg-[#edeef0] text-[#434654] rounded text-[11px] font-medium">
                    {rec.provider}
                  </span>
                  {rec.statusBadge && (
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${getStatusBadgeClass(
                        rec.statusBadge
                      )}`}
                    >
                      {rec.statusBadge}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="px-4 py-2.5 bg-[#f8f9fb] border-t border-[#c3c6d6]/60 flex items-center justify-between text-[12px] text-[#434654]">
                <button
                  onClick={() => onSelectRecord(rec)}
                  className="font-semibold text-[#003d9b] hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  View Details
                </button>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onShareRecord(rec)}
                    className="p-1.5 text-[#434654] hover:text-[#003d9b] hover:bg-[#edeef0] rounded"
                    title="Share with doctor"
                  >
                    <span className="material-symbols-outlined text-[18px]">share</span>
                  </button>
                  <button
                    onClick={() => {
                      alert(`Downloading ${rec.fileName || rec.title}...`);
                    }}
                    className="p-1.5 text-[#434654] hover:text-[#003d9b] hover:bg-[#edeef0] rounded"
                    title="Download document"
                  >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Remove "${rec.title}" from your vault?`)) {
                        onDeleteRecord(rec.id);
                      }
                    }}
                    className="p-1.5 text-[#434654] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/40 rounded"
                    title="Delete record"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List Mode View */}
      {viewMode === 'list' && filteredRecords.length > 0 && (
        <div className="bg-white rounded-xl border border-[#c3c6d6] overflow-hidden shadow-xs">
          <div className="divide-y divide-[#c3c6d6]/60">
            {filteredRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#f8f9fb] transition-colors"
              >
                <div
                  onClick={() => onSelectRecord(rec)}
                  className="flex items-start gap-3.5 flex-1 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[22px]">
                      {getCategoryIcon(rec.category)}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-[15px] font-bold text-[#191c1e] hover:text-[#003d9b] transition-colors">
                        {rec.title}
                      </h4>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${getStatusBadgeClass(
                          rec.statusBadge
                        )}`}
                      >
                        {rec.statusBadge}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#737685] mt-0.5">
                      {rec.date} • {rec.provider} {rec.doctor ? `• ${rec.doctor}` : ''}
                    </p>
                    <p className="text-[13px] text-[#434654] mt-1 line-clamp-1">{rec.summary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => onSelectRecord(rec)}
                    className="px-3 py-1.5 text-[12px] font-semibold text-[#003d9b] bg-[#0052cc]/10 hover:bg-[#0052cc]/20 rounded-lg transition-colors"
                  >
                    View Report
                  </button>
                  <button
                    onClick={() => onShareRecord(rec)}
                    className="p-1.5 text-[#434654] hover:text-[#003d9b] hover:bg-[#edeef0] rounded-lg"
                    title="Share"
                  >
                    <span className="material-symbols-outlined text-[20px]">share</span>
                  </button>
                  <button
                    onClick={() => {
                      alert(`Downloading ${rec.fileName || rec.title}...`);
                    }}
                    className="p-1.5 text-[#434654] hover:text-[#003d9b] hover:bg-[#edeef0] rounded-lg"
                    title="Download"
                  >
                    <span className="material-symbols-outlined text-[20px]">download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
