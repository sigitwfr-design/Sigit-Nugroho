import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DataSekolah from './components/DataSekolah';
import LaporanBulanan from './components/LaporanBulanan';
import SiPawas from './components/SiPawas';
import PengumumanBerita from './components/PengumumanBerita';
import ProfilKorwil from './components/ProfilKorwil';
import KelolaAkun from './components/KelolaAkun';
import { 
  Teacher, 
  Announcement, 
  MonthlyReport, 
  InspectorActivity, 
  SiPawasInstrument, 
  UserSession,
  SystemAccount,
  SchoolProfile,
  KepalaSekolah,
  SchoolTeacher,
  SchoolStaff
} from './types';
import { 
  INITIAL_TEACHERS, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_REPORTS, 
  INITIAL_ACTIVITIES, 
  INITIAL_SI_PAWAS_INSTRUMENTS,
  INITIAL_ACCOUNTS,
  LALAN_SCHOOLS
} from './data/mockData';
import {
  INITIAL_SCHOOL_PROFILES,
  INITIAL_KEPALA_SEKOLAH,
  INITIAL_SCHOOL_TEACHERS,
  INITIAL_SCHOOL_STAFF
} from './data/initialSchoolData';
import { MapPin, Globe, Phone, Mail } from 'lucide-react';

export default function App() {
  // Migrate localStorage if on old data version to ensure brand new Lalan school list loads
  const CURRENT_VERSION = 'LALAN_DATA_V8';
  if (typeof window !== 'undefined' && localStorage.getItem('LALAN_DATA_VERSION') !== CURRENT_VERSION) {
    localStorage.removeItem('LALAN_TEACHERS');
    localStorage.removeItem('LALAN_ANNOUNCEMENTS');
    localStorage.removeItem('LALAN_REPORTS');
    localStorage.removeItem('LALAN_ACTIVITIES');
    localStorage.removeItem('LALAN_SI_PAWAS_INSTRUMENTS');
    localStorage.removeItem('LALAN_ACCOUNTS');
    localStorage.removeItem('LALAN_SCHOOL_PROFILES');
    localStorage.removeItem('LALAN_KEPALA_SEKOLAH');
    localStorage.removeItem('LALAN_SCHOOL_TEACHERS');
    localStorage.removeItem('LALAN_SCHOOL_STAFF');
    localStorage.setItem('LALAN_DATA_VERSION', CURRENT_VERSION);
  }

  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');

  // Session State (Simulation of User Access)
  const [session, setSession] = useState<UserSession>({
    role: 'Guest'
  });

  // Core App States (Lazy loaded from localStorage)
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const data = localStorage.getItem('LALAN_ANNOUNCEMENTS');
    return data ? JSON.parse(data) : INITIAL_ANNOUNCEMENTS;
  });

  const [reports, setReports] = useState<MonthlyReport[]>(() => {
    const data = localStorage.getItem('LALAN_REPORTS');
    return data ? JSON.parse(data) : INITIAL_REPORTS;
  });

  const [activities, setActivities] = useState<InspectorActivity[]>(() => {
    const data = localStorage.getItem('LALAN_ACTIVITIES');
    return data ? JSON.parse(data) : INITIAL_ACTIVITIES;
  });

  const [instruments, setInstruments] = useState<SiPawasInstrument[]>(() => {
    const data = localStorage.getItem('LALAN_SI_PAWAS_INSTRUMENTS');
    return data ? JSON.parse(data) : INITIAL_SI_PAWAS_INSTRUMENTS;
  });

  const [accounts, setAccounts] = useState<SystemAccount[]>(() => {
    const data = localStorage.getItem('LALAN_ACCOUNTS');
    return data ? JSON.parse(data) : INITIAL_ACCOUNTS;
  });

  // New PIDAS (Data Sekolah) States
  const [schoolProfiles, setSchoolProfiles] = useState<SchoolProfile[]>(() => {
    const data = localStorage.getItem('LALAN_SCHOOL_PROFILES');
    return data ? JSON.parse(data) : INITIAL_SCHOOL_PROFILES;
  });

  const [kepalaSekolahs, setKepalaSekolahs] = useState<KepalaSekolah[]>(() => {
    const data = localStorage.getItem('LALAN_KEPALA_SEKOLAH');
    return data ? JSON.parse(data) : INITIAL_KEPALA_SEKOLAH;
  });

  const [schoolTeachers, setSchoolTeachers] = useState<SchoolTeacher[]>(() => {
    const data = localStorage.getItem('LALAN_SCHOOL_TEACHERS');
    return data ? JSON.parse(data) : INITIAL_SCHOOL_TEACHERS;
  });

  const [schoolStaffs, setSchoolStaffs] = useState<SchoolStaff[]>(() => {
    const data = localStorage.getItem('LALAN_SCHOOL_STAFF');
    return data ? JSON.parse(data) : INITIAL_SCHOOL_STAFF;
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('LALAN_ANNOUNCEMENTS', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('LALAN_REPORTS', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('LALAN_ACTIVITIES', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('LALAN_SI_PAWAS_INSTRUMENTS', JSON.stringify(instruments));
  }, [instruments]);

  useEffect(() => {
    localStorage.setItem('LALAN_ACCOUNTS', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('LALAN_SCHOOL_PROFILES', JSON.stringify(schoolProfiles));
  }, [schoolProfiles]);

  useEffect(() => {
    localStorage.setItem('LALAN_KEPALA_SEKOLAH', JSON.stringify(kepalaSekolahs));
  }, [kepalaSekolahs]);

  useEffect(() => {
    localStorage.setItem('LALAN_SCHOOL_TEACHERS', JSON.stringify(schoolTeachers));
  }, [schoolTeachers]);

  useEffect(() => {
    localStorage.setItem('LALAN_SCHOOL_STAFF', JSON.stringify(schoolStaffs));
  }, [schoolStaffs]);

  // Dynamic mapped teachers for dashboard stats backward compatibility
  const mappedTeachersForDashboard: Teacher[] = schoolTeachers.map(t => {
    const getLevel = (sch: string): 'PAUD' | 'SD' | 'SMP' => {
      if (LALAN_SCHOOLS.SMP.includes(sch)) return 'SMP';
      if (LALAN_SCHOOLS.PAUD.includes(sch)) return 'PAUD';
      return 'SD';
    };
    const getStatus = (jp: string): 'PNS' | 'PPPK' | 'Honorer' => {
      if (jp === 'PNS' || jp === 'CPNS') return 'PNS';
      if (jp === 'PPPK') return 'PPPK';
      return 'Honorer';
    };
    return {
      id: t.id,
      name: t.name,
      nip: t.nip,
      school: t.schoolName,
      level: getLevel(t.schoolName),
      status: getStatus(t.jenisPegawai),
      subjectOrClass: t.jabatan,
      phone: '-',
      email: '-',
      gender: 'Laki-laki'
    };
  });

  // Handler Actions
  const handleAddAnnouncement = (ann: Announcement) => {
    setAnnouncements(prev => [ann, ...prev]);
  };

  const handleAddReport = (report: MonthlyReport) => {
    setReports(prev => [report, ...prev]);
  };

  const handleAddActivity = (activity: InspectorActivity) => {
    setActivities(prev => [activity, ...prev]);
  };

  const handleAddInstrument = (ins: SiPawasInstrument) => {
    setInstruments(prev => [ins, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row" id="app-container">
      {/* Sidebar on Left */}
      <Sidebar 
        session={session} 
        onChangeSession={setSession} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        accounts={accounts}
      />

      {/* Main Column on Right */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Main Content Area */}
        <main className="px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full" id="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard 
            session={session}
            teachers={mappedTeachersForDashboard}
            announcements={announcements}
            reports={reports}
            activities={activities}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'profilkorwil' && (
          <ProfilKorwil 
            session={session}
          />
        )}

        {activeTab === 'dataguru' && (
          <DataSekolah 
            session={session}
            profiles={schoolProfiles}
            kepalaSekolahs={kepalaSekolahs}
            teachers={schoolTeachers}
            staffs={schoolStaffs}
            onUpdateProfiles={setSchoolProfiles}
            onUpdateKepala={setKepalaSekolahs}
            onUpdateTeachers={setSchoolTeachers}
            onUpdateStaffs={setSchoolStaffs}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'laporan' && (
          <LaporanBulanan 
            session={session}
            reports={reports}
            onSubmitReport={handleAddReport}
            teachers={schoolTeachers}
            staffs={schoolStaffs}
            kepalaSekolahs={kepalaSekolahs}
            profiles={schoolProfiles}
          />
        )}

        {activeTab === 'sipawas' && (
          <SiPawas 
            session={session}
            activities={activities}
            instruments={instruments}
            onAddActivity={handleAddActivity}
            onAddInstrument={handleAddInstrument}
          />
        )}

        {activeTab === 'pengumuman' && (
          <PengumumanBerita 
            session={session}
            announcements={announcements}
            onAddAnnouncement={handleAddAnnouncement}
          />
        )}

        {activeTab === 'kelolaakun' && (
          <KelolaAkun 
            session={session}
            accounts={accounts}
            onUpdateAccounts={setAccounts}
          />
        )}
      </main>

      {/* Government-look Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-10 mt-12 border-t border-slate-800" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h5 className="font-bold text-white text-sm mb-3">KONTAK KORWIL DIKBUD LALAN</h5>
              <p className="leading-relaxed">Kantor Korwil Dinas Pendidikan dan Kebudayaan Kecamatan Lalan, Kabupaten Musi Banyuasin, Provinsi Sumatera Selatan, Indonesia.</p>
              <div className="mt-4 space-y-2">
                <p className="flex items-center"><Phone className="w-4 h-4 mr-2 text-blue-400" /> +62 812-3456-7890</p>
                <p className="flex items-center"><Mail className="w-4 h-4 mr-2 text-blue-400" /> korwil.lalan@dikbud.muba.go.id</p>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-white text-sm mb-3">LAYANAN UTAMA</h5>
              <ul className="space-y-2">
                <li><button onClick={() => setActiveTab('dataguru')} className="hover:text-white transition-colors">Pusat Informasi Data Sekolah (PIDAS)</button></li>
                <li><button onClick={() => setActiveTab('laporan')} className="hover:text-white transition-colors">Validasi Laporan Bulanan PAUD-SD-SMP</button></li>
                <li><button onClick={() => setActiveTab('sipawas')} className="hover:text-white transition-colors">SI PAWAS - Instrumen Supervisi Digital</button></li>
                <li><button onClick={() => setActiveTab('pengumuman')} className="hover:text-white transition-colors">Edaran & Pengumuman Operasional</button></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-white text-sm mb-3">TENTANG KORWIL</h5>
              <p className="leading-relaxed">
                Koordinator Wilayah Dinas Pendidikan dan Kebudayaan Kecamatan Lalan berfungsi memfasilitasi sinkronisasi kebijakan dinas kabupaten dengan seluruh satuan pendidikan di wilayah perairan Kecamatan Lalan demi kemajuan mutu pendidikan anak bangsa.
              </p>
              <div className="mt-4 flex items-center text-[10px] font-mono">
                <Globe className="w-4 h-4 mr-1.5 text-blue-400 animate-pulse" />
                <span>DIKBUD KABUPATEN MUSI BANYUASIN</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-6 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px]">
            <p>© 2026 Dinas Pendidikan dan Kebudayaan Kabupaten Musi Banyuasin - Korwil Lalan. All Rights Reserved.</p>
            <p className="font-mono text-slate-500">Dikembangkan untuk Bapak SIGIT NUGROHO, SPd.SD., M.Si • Koordinator Wilayah & Pengawas Lalan</p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
