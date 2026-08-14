import React, { useState } from 'react';
import { TimelineEvent, MedicalRecord } from '../types';

interface TimelineViewProps {
  events: TimelineEvent[];
  records: MedicalRecord[];
  onSelectRecord: (record: MedicalRecord) => void;
  onOpenQuickUpload: () => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  events,
  records,
  onSelectRecord,
  onOpenQuickUpload,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [expandedEvents, setExpandedEvents] = useState<Record<string, boolean>>({
    'evt-1': true,
    'evt-2': true,
  });

  const categories = [
    { id: 'All Categories', label: 'All Categories', icon: 'filter_list' },
    { id: 'doctor', label: 'Doctor', icon: 'stethoscope' },
    { id: 'hospital', label: 'Hospital', icon: 'local_hospital' },
    { id: 'lab', label: 'Lab', icon: 'science' },
    { id: 'prescription', label: 'Prescription', icon: 'medication' },
  ];

  const filteredEvents = events.filter((evt) => {
    if (selectedCategory === 'All Categories') return true;
    return evt.category === selectedCategory;
  });

  // Group events by month
  const groupedEvents: { [month: string]: TimelineEvent[] } = {};
  filteredEvents.forEach((evt) => {
    if (!groupedEvents[evt.monthGroup]) {
      groupedEvents[evt.monthGroup] = [];
    }
    groupedEvents[evt.monthGroup].push(evt);
  });

  const toggleExpand = (id: string) => {
    setExpandedEvents((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getEventIcon = (category: string) => {
    switch (category) {
      case 'lab':
        return 'science';
      case 'doctor':
        return 'stethoscope';
      case 'hospital':
        return 'local_hospital';
      case 'prescription':
        return 'medication';
      case 'vaccine':
        return 'vaccines';
      default:
        return 'event';
    }
  };

  const getBadgeClass = (type?: string) => {
    switch (type) {
      case 'error':
        return 'bg-[#ffdad6] text-[#ba1a1a] border border-[#ba1a1a]/20';
      case 'warning':
        return 'bg-[#ffeed4] text-[#8a5300] border border-[#8a5300]/20';
      case 'success':
        return 'bg-[#d1f2e8] text-[#00684a] border border-[#00684a]/20';
      case 'tertiary':
        return 'bg-[#6ae1ff]/20 text-[#00687a] border border-[#00687a]/20';
      default:
        return 'bg-[#edeef0] text-[#434654]';
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold text-[#191c1e] tracking-tight">
            Medical Timeline
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#434654] mt-0.5">
            A chronological view of your health journey and clinical encounters
          </p>
        </div>
        <button
          onClick={onOpenQuickUpload}
          className="flex items-center gap-2 bg-[#003d9b] text-white px-4 py-2 rounded-lg font-semibold text-[13px] hover:bg-[#002d75] shadow-xs self-start sm:self-auto transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>Add Record to Timeline</span>
        </button>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full hide-scrollbar">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-[#003d9b] text-white shadow-xs'
                  : 'bg-white text-[#434654] border border-[#c3c6d6] hover:bg-[#edeef0]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* AI-Assisted Interpretation Banner */}
      <div className="bg-[#f0fdfa] border border-[#6ae1ff]/50 rounded-xl p-4 flex items-start gap-3 shadow-xs ai-glow">
        <div className="p-2 bg-[#6ae1ff]/20 rounded-lg text-[#00687a] shrink-0">
          <span className="material-symbols-outlined text-[22px]">auto_awesome</span>
        </div>
        <div>
          <h4 className="text-[14px] font-bold text-[#00687a]">
            AI-Assisted Interpretation Active
          </h4>
          <p className="text-[12px] text-[#434654] mt-0.5 leading-relaxed">
            Your timeline automatically groups related appointments, diagnostic labs, and active
            prescriptions to highlight longitudinal trends and cross-specialty care.
          </p>
        </div>
      </div>

      {/* Timeline Tree Structure */}
      <div className="relative pl-4 md:pl-6 space-y-10 mt-6">
        {/* Continuous Spine Line */}
        <div className="absolute left-[23px] md:left-[31px] top-4 bottom-4 w-0.5 bg-[#c3c6d6]" />

        {Object.entries(groupedEvents).map(([monthGroup, monthEvents]) => (
          <div key={monthGroup} className="space-y-6 relative">
            {/* Month Header Pin */}
            <div className="flex items-center gap-3 relative z-10">
              <span className="bg-[#003d9b] text-white text-[12px] font-bold px-3 py-1 rounded-full shadow-xs tracking-wide">
                {monthGroup}
              </span>
              <div className="h-px bg-[#c3c6d6] flex-1" />
            </div>

            {/* Month Events */}
            <div className="space-y-6 pl-2 md:pl-3">
              {monthEvents.map((evt) => {
                const isExpanded = expandedEvents[evt.id] ?? false;
                const matchedRecord = records.find((r) => r.id === evt.recordId);

                return (
                  <div key={evt.id} className="relative flex gap-4 md:gap-5 group">
                    {/* Node Circle Icon */}
                    <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white border-2 border-[#003d9b] flex items-center justify-center text-[#003d9b] shrink-0 shadow-xs z-10 group-hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined text-[20px]">
                        {getEventIcon(evt.category)}
                      </span>
                    </div>

                    {/* Content Card */}
                    <div className="flex-1 bg-white rounded-xl border border-[#c3c6d6] overflow-hidden hover:border-[#003d9b]/40 hover:shadow-md transition-all">
                      <div className="p-4 md:p-5">
                        {/* Event Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-[16px] font-bold text-[#191c1e]">{evt.title}</h3>
                            {evt.badge && (
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${getBadgeClass(
                                  evt.badge.type
                                )}`}
                              >
                                {evt.badge.text}
                              </span>
                            )}
                          </div>
                          <span className="text-[12px] font-semibold text-[#737685]">
                            {evt.dateStr} {evt.timeStr ? `• ${evt.timeStr}` : ''}
                          </span>
                        </div>

                        {/* Doctor / Provider info */}
                        <p className="text-[13px] font-medium text-[#434654] flex items-center gap-1.5 mb-3">
                          <span className="material-symbols-outlined text-[16px] text-[#737685]">
                            domain
                          </span>
                          {evt.doctorOrProvider}
                        </p>

                        {/* Extracted Metrics Chips */}
                        {evt.metrics && evt.metrics.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {evt.metrics.map((m, idx) => (
                              <div
                                key={idx}
                                className={`px-2.5 py-1 rounded-lg text-[12px] font-medium border flex items-center gap-1.5 ${
                                  m.status === 'high' || m.status === 'critical'
                                    ? 'bg-[#ffdad6]/40 border-[#ba1a1a]/30 text-[#ba1a1a]'
                                    : 'bg-[#f3f4f6] border-[#c3c6d6] text-[#191c1e]'
                                }`}
                              >
                                <span className="text-[#737685]">{m.name}:</span>
                                <span className="font-bold">
                                  {m.value} {m.unit}
                                </span>
                                {m.status === 'high' && (
                                  <span className="text-[10px] font-bold uppercase bg-[#ba1a1a] text-white px-1 rounded">
                                    High
                                  </span>
                                )}
                                {m.status === 'normal' && (
                                  <span className="text-[10px] font-bold uppercase text-[#00684a]">
                                    Normal
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Collapsible / Expandable details */}
                        {evt.description && (
                          <p className="text-[13px] text-[#434654] leading-relaxed mb-3">
                            {evt.description}
                          </p>
                        )}

                        {/* Actions */}
                        <div className="pt-3 border-t border-[#edeef0] flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {matchedRecord ? (
                              <button
                                onClick={() => onSelectRecord(matchedRecord)}
                                className="text-[12px] font-semibold text-[#003d9b] bg-[#0052cc]/10 hover:bg-[#0052cc]/20 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-[16px]">
                                  visibility
                                </span>
                                View Full Report
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  const placeholderRecord: MedicalRecord = {
                                    id: evt.id,
                                    title: evt.title,
                                    category: evt.category === 'lab' ? 'Lab Report' : 'Consultation',
                                    date: evt.dateStr + ', 2023',
                                    provider: evt.doctorOrProvider,
                                    summary: evt.description || 'Clinical timeline event details.',
                                    statusBadge: evt.badge?.text === 'High Values' ? 'High Values' : 'All normal',
                                    tags: [evt.category, 'Timeline Record'],
                                    metrics: evt.metrics,
                                  };
                                  onSelectRecord(placeholderRecord);
                                }}
                                className="text-[12px] font-semibold text-[#003d9b] bg-[#0052cc]/10 hover:bg-[#0052cc]/20 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-[16px]">
                                  visibility
                                </span>
                                View Event Details
                              </button>
                            )}

                            <button
                              onClick={() => alert(`Downloading records for ${evt.title}...`)}
                              className="text-[12px] font-medium text-[#434654] hover:text-[#003d9b] px-2.5 py-1.5 rounded-lg hover:bg-[#edeef0] transition-colors flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-[16px]">
                                download
                              </span>
                              Download PDF
                            </button>
                          </div>

                          {evt.expandable && (
                            <button
                              onClick={() => toggleExpand(evt.id)}
                              className="text-[#737685] hover:text-[#191c1e] p-1 rounded"
                            >
                              <span className="material-symbols-outlined text-[20px]">
                                {isExpanded ? 'expand_less' : 'expand_more'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Load Older Events button */}
      <div className="text-center pt-6">
        <button
          onClick={() => alert('Older records from 2022-2023 loaded into timeline.')}
          className="px-5 py-2.5 bg-white border border-[#c3c6d6] text-[#003d9b] rounded-xl font-semibold text-[13px] hover:bg-[#f3f4f6] shadow-xs transition-all"
        >
          Load Older Events (2022 - 2023)
        </button>
      </div>
    </div>
  );
};
