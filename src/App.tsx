import { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { MedicalRecordsView } from './components/MedicalRecordsView';
import { TimelineView } from './components/TimelineView';
import { MedicinesView } from './components/MedicinesView';
import { VisitPrepView } from './components/VisitPrepView';
import { SharedRecordsView } from './components/SharedRecordsView';
import { QuickUploadModal } from './components/QuickUploadModal';
import { EmergencyModal } from './components/EmergencyModal';
import { RecordDetailModal } from './components/RecordDetailModal';
import { ShareRecordModal } from './components/ShareRecordModal';
import { AddMedicationModal } from './components/AddMedicationModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { SettingsModal } from './components/SettingsModal';
import { SupportModal } from './components/SupportModal';

import {
  INITIAL_RECORDS,
  INITIAL_TIMELINE_EVENTS,
  INITIAL_MEDICATIONS,
  INITIAL_SHARED_PERMISSIONS,
  INITIAL_VISIT_PREP,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import { MedicalRecord, TimelineEvent, Medication, SharedPermission, VisitPrepData, AppNotification } from './types';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // App Data State
  const [records, setRecords] = useState<MedicalRecord[]>(INITIAL_RECORDS);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(INITIAL_TIMELINE_EVENTS);
  const [medications, setMedications] = useState<Medication[]>(INITIAL_MEDICATIONS);
  const [sharedLinks, setSharedLinks] = useState<SharedPermission[]>(INITIAL_SHARED_PERMISSIONS);
  const [visitPrep, setVisitPrep] = useState<VisitPrepData>(INITIAL_VISIT_PREP);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Global Search State
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Drawers State
  const [isQuickUploadOpen, setIsQuickUploadOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [selectedRecordForDetail, setSelectedRecordForDetail] = useState<MedicalRecord | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [selectedRecordForShare, setSelectedRecordForShare] = useState<MedicalRecord | null>(null);
  const [isAddMedicationOpen, setIsAddMedicationOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  // Unread notifications count
  const unreadNotifCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  // Actions
  const handleAddRecord = (newRec: MedicalRecord, newEvent?: TimelineEvent) => {
    setRecords((prev) => [newRec, ...prev]);
    if (newEvent) {
      setTimelineEvents((prev) => [newEvent, ...prev]);
    }
    // Add Notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'New Document Processed',
        message: `${newRec.title} was added to your vault with AI summary.`,
        timeAgo: 'Just now',
        type: 'alert',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleDeleteRecord = (recordId: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== recordId));
  };

  const handleToggleMedication = (medId: string) => {
    setMedications((prev) =>
      prev.map((m) => {
        if (m.id === medId) {
          const nextTaken = !m.takenToday;
          return {
            ...m,
            takenToday: nextTaken,
            adherenceLogs: m.adherenceLogs
              ? [nextTaken, ...m.adherenceLogs.slice(0, 6)]
              : [nextTaken],
          };
        }
        return m;
      })
    );
  };

  const handleAddMedication = (newMed: Medication) => {
    setMedications((prev) => [newMed, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Medication Added',
        message: `${newMed.name} (${newMed.dosage}) added to active tracker.`,
        timeAgo: 'Just now',
        type: 'prescription',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleAddSharedLink = (newLink: SharedPermission) => {
    setSharedLinks((prev) => [newLink, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Secure Link Created',
        message: `Encrypted access granted for ${newLink.recipient}.`,
        timeAgo: 'Just now',
        type: 'share',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleRevokeSharedLink = (linkId: string) => {
    setSharedLinks((prev) => prev.filter((l) => l.id !== linkId));
  };

  const handleOpenShareForRecord = (record: MedicalRecord) => {
    setSelectedRecordForShare(record);
    setIsShareModalOpen(true);
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSelectNotification = (notif: AppNotification) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    if (notif.type === 'prescription') {
      setActiveTab('medicines');
    } else if (notif.type === 'share') {
      setActiveTab('shared');
    } else {
      setActiveTab('records');
    }
    setIsNotificationsOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-[#191c1e] flex flex-col selection:bg-[#0052cc]/15 selection:text-[#003d9b]">
      {/* Fixed Sidebar for Desktop & Slide-out for Mobile */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenQuickUpload={() => setIsQuickUploadOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Area (Offset by Sidebar width on md+ screens) */}
      <div className="md:pl-64 flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <Header
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onOpenEmergency={() => setIsEmergencyOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          unreadNotificationsCount={unreadNotifCount}
          searchQuery={searchQuery}
          setSearchQuery={(q) => {
            setSearchQuery(q);
            if (q.trim() && activeTab !== 'records') {
              setActiveTab('records');
            }
          }}
        />

        {/* Dynamic Screen View */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto animate-in fade-in duration-150">
          {activeTab === 'dashboard' && (
            <DashboardView
              records={records}
              timelineEvents={timelineEvents}
              medications={medications}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onSelectRecord={(rec) => setSelectedRecordForDetail(rec)}
              onToggleMedication={handleToggleMedication}
              onOpenQuickUpload={() => setIsQuickUploadOpen(true)}
              onOpenAddMedication={() => setIsAddMedicationOpen(true)}
            />
          )}

          {activeTab === 'records' && (
            <MedicalRecordsView
              records={records}
              onSelectRecord={(rec) => setSelectedRecordForDetail(rec)}
              onOpenQuickUpload={() => setIsQuickUploadOpen(true)}
              onShareRecord={handleOpenShareForRecord}
              onDeleteRecord={handleDeleteRecord}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          )}

          {activeTab === 'timeline' && (
            <TimelineView
              events={timelineEvents}
              records={records}
              onSelectRecord={(rec) => setSelectedRecordForDetail(rec)}
              onOpenQuickUpload={() => setIsQuickUploadOpen(true)}
            />
          )}

          {activeTab === 'medicines' && (
            <MedicinesView
              medications={medications}
              onToggleMedication={handleToggleMedication}
              onOpenAddMedication={() => setIsAddMedicationOpen(true)}
            />
          )}

          {activeTab === 'visit-prep' && (
            <VisitPrepView
              records={records}
              medications={medications}
              visitPrep={visitPrep}
              onUpdateVisitPrep={setVisitPrep}
            />
          )}

          {activeTab === 'shared' && (
            <SharedRecordsView
              sharedLinks={sharedLinks}
              records={records}
              onRevokeLink={handleRevokeSharedLink}
              onOpenShareModal={() => {
                setSelectedRecordForShare(null);
                setIsShareModalOpen(true);
              }}
            />
          )}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <QuickUploadModal
        isOpen={isQuickUploadOpen}
        onClose={() => setIsQuickUploadOpen(false)}
        onAddRecord={handleAddRecord}
      />

      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      <RecordDetailModal
        record={selectedRecordForDetail}
        onClose={() => setSelectedRecordForDetail(null)}
        onShareRecord={(rec) => {
          setSelectedRecordForDetail(null);
          handleOpenShareForRecord(rec);
        }}
      />

      <ShareRecordModal
        isOpen={isShareModalOpen}
        onClose={() => {
          setIsShareModalOpen(false);
          setSelectedRecordForShare(null);
        }}
        records={records}
        initialSelectedRecord={selectedRecordForShare}
        onAddSharedLink={handleAddSharedLink}
      />

      <AddMedicationModal
        isOpen={isAddMedicationOpen}
        onClose={() => setIsAddMedicationOpen(false)}
        onAddMedication={handleAddMedication}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
        onSelectNotification={handleSelectNotification}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />
    </div>
  );
}
