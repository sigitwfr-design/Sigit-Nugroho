import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  User, 
  Users, 
  MapPin, 
  Upload, 
  BookOpen, 
  Award, 
  FileText, 
  Calendar, 
  Camera, 
  X, 
  Check, 
  ShieldAlert, 
  Info,
  Map,
  ChevronRight,
  School,
  Briefcase
} from 'lucide-react';
import { 
  UserSession, 
  SchoolLevel, 
  SchoolProfile, 
  KepalaSekolah, 
  SchoolTeacher, 
  SchoolStaff 
} from '../types';
import { LALAN_SCHOOLS, SCHOOL_NPSN } from '../data/mockData';
import { getFallbackProfile, getFallbackKepalaSekolah } from '../data/initialSchoolData';

interface DataSekolahProps {
  session: UserSession;
  profiles: SchoolProfile[];
  kepalaSekolahs: KepalaSekolah[];
  teachers: SchoolTeacher[];
  staffs: SchoolStaff[];
  onUpdateProfiles: (profiles: SchoolProfile[]) => void;
  onUpdateKepala: (kepala: KepalaSekolah[]) => void;
  onUpdateTeachers: (teachers: SchoolTeacher[]) => void;
  onUpdateStaffs: (staffs: SchoolStaff[]) => void;
  onNavigateToTab?: (tabId: string) => void;
}

export default function DataSekolah({
  session,
  profiles,
  kepalaSekolahs,
  teachers,
  staffs,
  onUpdateProfiles,
  onUpdateKepala,
  onUpdateTeachers,
  onUpdateStaffs,
  onNavigateToTab
}: DataSekolahProps) {
  
  // 1. Authorization Rules
  // Akses penuh untuk Korwil & Admin Korwil
  const isKorwil = session.role === 'Korwil' || session.role === 'Admin Korwil';
  // Sekolah role is locked to session.schoolName
  const isSchoolOperator = session.role === 'Sekolah';
  
  // Check if current user has modification rights for the SELECTED school
  const canModifySchool = (schoolName: string) => {
    if (isKorwil) return true;
    if (isSchoolOperator && session.schoolName === schoolName) return true;
    return false;
  };

  // 2. Active School Selection State
  const [selectedSchool, setSelectedSchool] = useState<string>('');
  const [selectedLevel, setSelectedLevel] = useState<SchoolLevel>('SD');

  // Auto select school if user is a School Operator
  useEffect(() => {
    if (isSchoolOperator && session.schoolName) {
      setSelectedSchool(session.schoolName);
      setSelectedLevel(session.schoolLevel || 'SD');
    } else {
      // Pick first school of default level if not selected
      const firstSchool = LALAN_SCHOOLS.SD[0] || '';
      setSelectedSchool(firstSchool);
      setSelectedLevel('SD');
    }
  }, [session, isSchoolOperator]);

  // 3. Search and Filtering for School Selection (Korwil view)
  const [schoolSearchQuery, setSchoolSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'profil' | 'kepala' | 'guru' | 'pegawai'>('profil');

  // Gather list of schools for the left side pane (only for Korwil/Pengawas)
  const allSchoolsInLevel = LALAN_SCHOOLS[selectedLevel] || [];
  const filteredSchoolsInLevel = allSchoolsInLevel.filter(school => 
    school.toLowerCase().includes(schoolSearchQuery.toLowerCase()) ||
    (SCHOOL_NPSN[school] && SCHOOL_NPSN[school].includes(schoolSearchQuery))
  );

  // 4. Retrieve Active School's Profile and Kepala Sekolah
  const activeProfile: SchoolProfile = profiles.find(p => p.schoolName === selectedSchool) || 
    getFallbackProfile(selectedSchool, selectedLevel);

  const activeKepala: KepalaSekolah = kepalaSekolahs.find(k => k.schoolName === selectedSchool) || 
    getFallbackKepalaSekolah(selectedSchool);

  const hasKepala = activeKepala && activeKepala.name && activeKepala.name !== 'Belum Ditentukan';
  const kepalaCount = hasKepala ? 1 : 0;

  // Filter lists for current selected school
  const activeTeachers = teachers.filter(t => t.schoolName === selectedSchool);
  const activeStaffs = staffs.filter(s => s.schoolName === selectedSchool);

  // 5. State for Modals & Form Handlers
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showKepalaModal, setShowKepalaModal] = useState(false);
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [showStaffModal, setShowStaffModal] = useState(false);

  // Form states for Profil Sekolah
  const [formNpsn, setFormNpsn] = useState('');
  const [formVisi, setFormVisi] = useState('');
  const [formMisi, setFormMisi] = useState('');
  const [formAlamatDesa, setFormAlamatDesa] = useState('');
  const [formKecamatan, setFormKecamatan] = useState('Lalan');
  const [formKabupaten, setFormKabupaten] = useState('Musi Banyuasin');
  const [formMapsUrl, setFormMapsUrl] = useState('');
  const [formLatitude, setFormLatitude] = useState('');
  const [formLongitude, setFormLongitude] = useState('');
  const [locationStatus, setLocationStatus] = useState('');

  // Form states for Kepala Sekolah
  const [formKepalaName, setFormKepalaName] = useState('');
  const [formKepalaBirth, setFormKepalaBirth] = useState('');
  const [formKepalaNik, setFormKepalaNik] = useState('');
  const [formKepalaNip, setFormKepalaNip] = useState('');
  const [formKepalaPangkat, setFormKepalaPangkat] = useState('');
  const [formKepalaJabatan, setFormKepalaJabatan] = useState('Kepala Sekolah');
  const [formKepalaSk, setFormKepalaSk] = useState('');
  const [formKepalaPhoto, setFormKepalaPhoto] = useState('');

  // Form states for Teachers (Guru)
  const [editingTeacher, setEditingTeacher] = useState<SchoolTeacher | null>(null);
  const [formTeacherName, setFormTeacherName] = useState('');
  const [formTeacherBirth, setFormTeacherBirth] = useState('');
  const [formTeacherNik, setFormTeacherNik] = useState('');
  const [formTeacherNip, setFormTeacherNip] = useState('');
  const [formTeacherPangkat, setFormTeacherPangkat] = useState('');
  const [formTeacherJabatan, setFormTeacherJabatan] = useState('Guru Kelas');
  const [formTeacherJenis, setFormTeacherJenis] = useState('PNS');
  const [formTeacherTugas, setFormTeacherTugas] = useState('');

  // Form states for Staff (Pegawai)
  const [editingStaff, setEditingStaff] = useState<SchoolStaff | null>(null);
  const [formStaffName, setFormStaffName] = useState('');
  const [formStaffBirth, setFormStaffBirth] = useState('');
  const [formStaffNik, setFormStaffNik] = useState('');
  const [formStaffNip, setFormStaffNip] = useState('');
  const [formStaffPangkat, setFormStaffPangkat] = useState('');
  const [formStaffJabatan, setFormStaffJabatan] = useState('Operator Sekolah');
  const [formStaffJenis, setFormStaffJenis] = useState('Honor');

  // Profile modal trigger
  const handleOpenProfileModal = () => {
    setFormNpsn(activeProfile.npsn);
    setFormVisi(activeProfile.visi);
    setFormMisi(activeProfile.misi);
    setFormAlamatDesa(activeProfile.alamatDesa);
    setFormKecamatan(activeProfile.kecamatan);
    setFormKabupaten(activeProfile.kabupaten);
    setFormMapsUrl(activeProfile.mapsUrl);
    setFormLatitude(activeProfile.latitude !== undefined ? activeProfile.latitude.toString() : '');
    setFormLongitude(activeProfile.longitude !== undefined ? activeProfile.longitude.toString() : '');
    setShowProfileModal(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...profiles];
    const idx = updated.findIndex(p => p.schoolName === selectedSchool);

    const latVal = formLatitude.trim() ? parseFloat(formLatitude) : undefined;
    const lngVal = formLongitude.trim() ? parseFloat(formLongitude) : undefined;

    const payload: SchoolProfile = {
      schoolName: selectedSchool,
      npsn: formNpsn,
      level: selectedLevel,
      visi: formVisi,
      misi: formMisi,
      alamatDesa: formAlamatDesa,
      kecamatan: formKecamatan,
      kabupaten: formKabupaten,
      latitude: latVal,
      longitude: lngVal,
      mapsUrl: (latVal && lngVal)
        ? `https://maps.google.com/maps?q=${latVal},${lngVal}&z=16&output=embed`
        : (formMapsUrl || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127500.0!2d104.3000!3d-2.3000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b2e3b2e3b2e3b%3A0x2e3b2e3b2e3b2e3b!2sKecamatan%20Lalan%2C%20Kabupaten%20Musi%20Banyuasin%2C%20Sumatera%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000')
    };

    if (idx !== -1) {
      updated[idx] = payload;
    } else {
      updated.push(payload);
    }
    onUpdateProfiles(updated);
    setShowProfileModal(false);
  };

  const handleUpdateLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolokasi tidak didukung oleh browser ini.');
      return;
    }

    setLocationStatus('Mengambil koordinat GPS presisi tinggi...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const updated = [...profiles];
        const idx = updated.findIndex(p => p.schoolName === selectedSchool);

        const currentProfile = profiles.find(p => p.schoolName === selectedSchool) || 
          getFallbackProfile(selectedSchool, selectedLevel);

        const newMapsUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;

        const payload: SchoolProfile = {
          ...currentProfile,
          latitude,
          longitude,
          mapsUrl: newMapsUrl
        };

        if (idx !== -1) {
          updated[idx] = payload;
        } else {
          updated.push(payload);
        }

        onUpdateProfiles(updated);
        setLocationStatus(`Sukses! Koordinat direkam (Akurasi: ±${Math.round(accuracy)}m)`);
        
        setTimeout(() => {
          setLocationStatus('');
        }, 5000);
      },
      (error) => {
        console.error('Error getting high accuracy location:', error);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationStatus('Gagal: Izin akses lokasi ditolak browser.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationStatus('Gagal: Sinyal GPS / posisi tidak tersedia.');
            break;
          case error.TIMEOUT:
            setLocationStatus('Gagal: Waktu pencarian lokasi habis (timeout).');
            break;
          default:
            setLocationStatus('Gagal mengambil lokasi.');
        }
        setTimeout(() => {
          setLocationStatus('');
        }, 5000);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };

  // Kepala Sekolah modal trigger
  const handleOpenKepalaModal = () => {
    setFormKepalaName(activeKepala.name);
    setFormKepalaBirth(activeKepala.birthPlaceDate);
    setFormKepalaNik(activeKepala.nik);
    setFormKepalaNip(activeKepala.nip);
    setFormKepalaPangkat(activeKepala.pangkatGolongan);
    setFormKepalaJabatan(activeKepala.jabatan || 'Kepala Sekolah');
    setFormKepalaSk(activeKepala.skTanggal);
    setFormKepalaPhoto(activeKepala.photoUrl || '');
    setShowKepalaModal(true);
  };

  const handleSaveKepala = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...kepalaSekolahs];
    const idx = updated.findIndex(k => k.schoolName === selectedSchool);

    const payload: KepalaSekolah = {
      schoolName: selectedSchool,
      name: formKepalaName,
      birthPlaceDate: formKepalaBirth,
      nik: formKepalaNik,
      nip: formKepalaNip,
      pangkatGolongan: formKepalaPangkat,
      jabatan: formKepalaJabatan,
      skTanggal: formKepalaSk,
      photoUrl: formKepalaPhoto
    };

    if (idx !== -1) {
      updated[idx] = payload;
    } else {
      updated.push(payload);
    }
    onUpdateKepala(updated);
    setShowKepalaModal(false);
  };

  // Mock Photo Upload for Kepala Sekolah using File Reader
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormKepalaPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Teacher CRUD Trigger
  const handleOpenAddTeacher = () => {
    setEditingTeacher(null);
    setFormTeacherName('');
    setFormTeacherBirth('Lalan, 1 Juli 1990');
    setFormTeacherNik('-');
    setFormTeacherNip('-');
    setFormTeacherPangkat('-');
    setFormTeacherJabatan('Guru Kelas');
    setFormTeacherJenis('PNS');
    setFormTeacherTugas('');
    setShowTeacherModal(true);
  };

  const handleOpenEditTeacher = (teacher: SchoolTeacher) => {
    setEditingTeacher(teacher);
    setFormTeacherName(teacher.name);
    setFormTeacherBirth(teacher.birthPlaceDate);
    setFormTeacherNik(teacher.nik);
    setFormTeacherNip(teacher.nip);
    setFormTeacherPangkat(teacher.pangkatGolongan);
    setFormTeacherJabatan(teacher.jabatan);
    setFormTeacherJenis(teacher.jenisPegawai);
    setFormTeacherTugas(teacher.tugasMengajar || '');
    setShowTeacherModal(true);
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTeacherName.trim()) return;

    const updated = [...teachers];
    if (editingTeacher) {
      // Edit mode
      const idx = updated.findIndex(t => t.id === editingTeacher.id);
      if (idx !== -1) {
        updated[idx] = {
          ...editingTeacher,
          name: formTeacherName,
          birthPlaceDate: formTeacherBirth,
          nik: formTeacherNik,
          nip: formTeacherNip,
          pangkatGolongan: formTeacherPangkat,
          jabatan: formTeacherJabatan,
          jenisPegawai: formTeacherJenis,
          tugasMengajar: formTeacherTugas
        };
      }
    } else {
      // Add mode
      const newTeacher: SchoolTeacher = {
        id: 'TCH' + Date.now(),
        schoolName: selectedSchool,
        name: formTeacherName,
        birthPlaceDate: formTeacherBirth,
        nik: formTeacherNik,
        nip: formTeacherNip,
        pangkatGolongan: formTeacherPangkat,
        jabatan: formTeacherJabatan,
        jenisPegawai: formTeacherJenis,
        tugasMengajar: formTeacherTugas
      };
      updated.push(newTeacher);
    }

    onUpdateTeachers(updated);
    setShowTeacherModal(false);
  };

  const handleDeleteTeacher = (id: string, name: string) => {
    const conf = window.confirm(`Apakah Anda yakin ingin menghapus data Guru "${name}"?`);
    if (conf) {
      onUpdateTeachers(teachers.filter(t => t.id !== id));
    }
  };

  // Staff CRUD Trigger
  const handleOpenAddStaff = () => {
    setEditingStaff(null);
    setFormStaffName('');
    setFormStaffBirth('Lalan, 1 Januari 1992');
    setFormStaffNik('-');
    setFormStaffNip('-');
    setFormStaffPangkat('-');
    setFormStaffJabatan('Operator Sekolah');
    setFormStaffJenis('Honor');
    setShowStaffModal(true);
  };

  const handleOpenEditStaff = (staff: SchoolStaff) => {
    setEditingStaff(staff);
    setFormStaffName(staff.name);
    setFormStaffBirth(staff.birthPlaceDate);
    setFormStaffNik(staff.nik);
    setFormStaffNip(staff.nip);
    setFormStaffPangkat(staff.pangkatGolongan);
    setFormStaffJabatan(staff.jabatan);
    setFormStaffJenis(staff.jenisPegawai);
    setShowStaffModal(true);
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formStaffName.trim()) return;

    const updated = [...staffs];
    if (editingStaff) {
      // Edit mode
      const idx = updated.findIndex(s => s.id === editingStaff.id);
      if (idx !== -1) {
        updated[idx] = {
          ...editingStaff,
          name: formStaffName,
          birthPlaceDate: formStaffBirth,
          nik: formStaffNik,
          nip: formStaffNip,
          pangkatGolongan: formStaffPangkat,
          jabatan: formStaffJabatan,
          jenisPegawai: formStaffJenis
        };
      }
    } else {
      // Add mode
      const newStaff: SchoolStaff = {
        id: 'STF' + Date.now(),
        schoolName: selectedSchool,
        name: formStaffName,
        birthPlaceDate: formStaffBirth,
        nik: formStaffNik,
        nip: formStaffNip,
        pangkatGolongan: formStaffPangkat,
        jabatan: formStaffJabatan,
        jenisPegawai: formStaffJenis
      };
      updated.push(newStaff);
    }

    onUpdateStaffs(updated);
    setShowStaffModal(false);
  };

  const handleDeleteStaff = (id: string, name: string) => {
    const conf = window.confirm(`Apakah Anda yakin ingin menghapus data Pegawai "${name}"?`);
    if (conf) {
      onUpdateStaffs(staffs.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6" id="pidas-section">
      {/* Visual Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-lg border-b-4 border-amber-500 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-850 rounded-full opacity-25 pointer-events-none"></div>
        <div className="absolute left-1/4 bottom-0 w-44 h-44 bg-indigo-800 rounded-full opacity-15 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="bg-amber-400 text-indigo-950 text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded shadow-sm inline-flex items-center space-x-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>PIDAS KORWIL LALAN</span>
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight mt-3 uppercase text-white">
              Pusat Informasi Data Sekolah
            </h2>
            <p className="text-xs text-indigo-200 mt-1 max-w-2xl font-medium">
              Sistem Database Sekolah Terintegrasi (PAUD, SD, SMP) Kecamatan Lalan, Kabupaten Musi Banyuasin. Kelola Profil, Kepala Sekolah, Guru, dan Tenaga Kependidikan secara akurat.
            </p>
          </div>

          <div className="bg-indigo-950/80 border border-indigo-800/80 p-3.5 rounded-xl text-right shrink-0">
            <span className="text-[10px] text-indigo-300 block uppercase font-bold tracking-wider">Peran Pengguna Saat Ini</span>
            <span className="text-amber-400 font-extrabold text-xs block uppercase mt-0.5">{session.role}</span>
            {session.schoolName && (
              <span className="text-[10px] text-white block font-mono bg-indigo-900 px-2 py-0.5 rounded mt-1 text-center max-w-[200px] truncate">
                {session.schoolName}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Left school list (102 schools), Right school details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: School Selection list. 
            Strict constraint: Hide school selection and lock if role is "Sekolah" */}
        {isSchoolOperator ? (
          <div className="lg:col-span-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <span className="text-[10px] font-black uppercase text-indigo-900 tracking-wider block">Operator Terkunci</span>
            <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center space-x-2">
              <School className="w-5 h-5 text-indigo-600 shrink-0" />
              <div className="truncate">
                <span className="text-xs font-black block text-indigo-950 truncate">{session.schoolName}</span>
                <span className="text-[9px] font-black text-indigo-500 uppercase">JENJANG {session.schoolLevel}</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
              Sebagai operator sekolah binaan, Anda otomatis diarahkan dan hanya diperbolehkan mengelola data lembaga Anda sendiri.
            </p>
          </div>
        ) : (
          // Korwil or Pengawas see the full 102 school selection sidebar
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[750px]" id="schools-sidebar">
            {/* Header / Level selector */}
            <div className="p-4 bg-slate-50 border-b border-slate-100 space-y-3 shrink-0">
              <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Lembaga Binaan Lalan</h3>
              
              <div className="flex space-x-1 bg-slate-200 p-1 rounded-lg">
                {(['SD', 'SMP', 'PAUD'] as SchoolLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setSelectedLevel(lvl);
                      const levelSchools = LALAN_SCHOOLS[lvl] || [];
                      if (levelSchools.length > 0) {
                        setSelectedSchool(levelSchools[0]);
                      }
                    }}
                    className={`flex-1 text-center py-1.5 text-[10px] font-black rounded uppercase tracking-wider transition-all ${
                      selectedLevel === lvl 
                        ? 'bg-indigo-950 text-white shadow' 
                        : 'text-slate-600 hover:text-indigo-950 hover:bg-slate-300/50'
                    }`}
                  >
                    {lvl}
                    <span className="ml-1 text-[8px] opacity-75">({(LALAN_SCHOOLS[lvl] || []).length})</span>
                  </button>
                ))}
              </div>

              {/* Search school */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari sekolah atau NPSN..."
                  value={schoolSearchQuery}
                  onChange={(e) => setSchoolSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-slate-700"
                />
              </div>
            </div>

            {/* School List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {filteredSchoolsInLevel.length > 0 ? (
                filteredSchoolsInLevel.map((sch) => {
                  const isSelected = selectedSchool === sch;
                  const npsn = SCHOOL_NPSN[sch] || '-';
                  return (
                    <button
                      key={sch}
                      onClick={() => setSelectedSchool(sch)}
                      className={`w-full text-left p-3 flex items-center justify-between transition-colors ${
                        isSelected 
                          ? 'bg-indigo-50 text-indigo-950 border-r-4 border-indigo-600' 
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="truncate pr-2">
                        <span className="font-bold text-[11px] block truncate leading-snug">{sch}</span>
                        <span className="text-[9px] text-slate-400 font-mono">NPSN: {npsn}</span>
                      </div>
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-indigo-600' : 'text-slate-300'}`} />
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-slate-400 text-xs font-medium">
                  Tidak ditemukan sekolah dengan kata kunci "{schoolSearchQuery}".
                </div>
              )}
            </div>

            <div className="bg-slate-50 p-3 border-t border-slate-100 text-[10px] text-slate-400 font-mono text-center shrink-0">
              TOTAL BINAAAN: 102 LEMBAGA
            </div>
          </div>
        )}

        {/* RIGHT COLUMN: Selected School Detailed View */}
        <div className={`${isSchoolOperator ? 'lg:col-span-9' : 'lg:col-span-8'} bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden`}>
          
          {/* Detailed School Title Bar */}
          <div className="p-5 bg-indigo-950 text-white border-b border-indigo-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded text-white tracking-widest ${
                  selectedLevel === 'SD' ? 'bg-emerald-600' : selectedLevel === 'SMP' ? 'bg-red-600' : 'bg-blue-600'
                }`}>
                  Jenjang {selectedLevel}
                </span>
                <span className="text-[10px] font-mono text-indigo-200">NPSN: {activeProfile.npsn}</span>
              </div>
              <h3 className="text-lg font-black tracking-tight uppercase text-amber-400 mt-1">
                {selectedSchool}
              </h3>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {onNavigateToTab && (
                <button
                  onClick={() => onNavigateToTab('laporan')}
                  className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-[11px] font-black uppercase tracking-wider px-3.5 py-2 rounded-xl flex items-center space-x-1.5 transition-all shadow-md active:scale-95"
                  title="Buka Laporan Bulanan untuk sekolah ini"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Laporan Bulanan</span>
                </button>
              )}

              {/* Read only notification */}
              {!canModifySchool(selectedSchool) && (
                <span className="bg-white/10 text-indigo-200 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-white/5 inline-flex items-center space-x-1">
                  <Info className="w-3.5 h-3.5 text-amber-400" />
                  <span>Membaca (Read-Only)</span>
                </span>
              )}
            </div>
          </div>

          {/* Sub-Tabs for details */}
          <div className="bg-slate-50 px-4 border-b border-slate-200 flex space-x-2 overflow-x-auto">
            {[
              { id: 'profil', label: 'Profil Sekolah', icon: School },
              { id: 'kepala', label: 'Kepala Sekolah', icon: User },
              { id: 'guru', label: `Data Guru (${activeTeachers.length})`, icon: Users },
              { id: 'pegawai', label: `Tenaga Kependidikan (${activeStaffs.length})`, icon: Briefcase },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isTabActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-3 px-4 text-xs font-black tracking-wide uppercase border-b-2 transition-all inline-flex items-center space-x-2 shrink-0 ${
                    isTabActive 
                      ? 'border-indigo-600 text-indigo-900 font-extrabold bg-indigo-50/20' 
                      : 'border-transparent text-slate-500 hover:text-indigo-900 hover:border-slate-300'
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${isTabActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel Content */}
          <div className="p-6">
            
            {/* TAB 1: PROFIL SEKOLAH */}
            {activeTab === 'profil' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left block: identity metadata */}
                  <div className="space-y-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Identitas Instansi</span>
                      
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <span className="text-slate-400 font-bold">NPSN:</span>
                        <span className="col-span-2 text-slate-800 font-mono font-bold">{activeProfile.npsn}</span>

                        <span className="text-slate-400 font-bold">Desa (Polder):</span>
                        <span className="col-span-2 text-slate-800 font-bold">{activeProfile.alamatDesa}</span>

                        <span className="text-slate-400 font-bold">Kecamatan:</span>
                        <span className="col-span-2 text-slate-800 font-bold">{activeProfile.kecamatan}</span>

                        <span className="text-slate-400 font-bold">Kabupaten:</span>
                        <span className="col-span-2 text-slate-800 font-bold">{activeProfile.kabupaten}</span>
                      </div>
                    </div>

                    {/* Maps location container */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block inline-flex items-center space-x-1">
                          <MapPin className="w-3.5 h-3.5 text-red-500" />
                          <span>Maps Lokasi Lembaga</span>
                        </span>

                        {activeProfile.latitude !== undefined && activeProfile.longitude !== undefined && (
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-black uppercase px-2 py-0.5 rounded tracking-wide">
                            Koordinat Aktif
                          </span>
                        )}
                      </div>

                      <div className="w-full h-44 bg-slate-200 rounded-lg overflow-hidden relative shadow-inner border border-slate-300">
                        <iframe 
                          src={activeProfile.latitude && activeProfile.longitude 
                            ? `https://maps.google.com/maps?q=${activeProfile.latitude},${activeProfile.longitude}&z=16&output=embed` 
                            : activeProfile.mapsUrl}
                          className="w-full h-full border-0" 
                          allowFullScreen={true} 
                          loading="lazy"
                          title={`Lokasi ${selectedSchool}`}
                          referrerPolicy="no-referrer"
                        ></iframe>
                      </div>

                      {/* Display Location Note */}
                      <div className="space-y-2">
                        <div className="p-2.5 bg-white rounded-lg border border-slate-150 text-[10px] space-y-1">
                          <div className="flex justify-between items-center text-slate-500">
                            <span>Lintang (Latitude):</span>
                            <span className="font-mono font-bold text-slate-800">{activeProfile.latitude !== undefined ? activeProfile.latitude.toFixed(6) : '-'}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-500">
                            <span>Bujur (Longitude):</span>
                            <span className="font-mono font-bold text-slate-800">{activeProfile.longitude !== undefined ? activeProfile.longitude.toFixed(6) : '-'}</span>
                          </div>
                          <p className="text-[9px] text-slate-400 font-medium pt-1 border-t border-slate-100 text-center">
                            Koordinat: Kecamatan Lalan, Musi Banyuasin, Sumatera Selatan
                          </p>
                        </div>

                        {/* Automatic Update Button for school operator / Korwil */}
                        {canModifySchool(selectedSchool) && (
                          <div className="space-y-1.5 pt-1">
                            <button
                              type="button"
                              onClick={handleUpdateLocation}
                              className="w-full bg-indigo-600 hover:bg-indigo-750 text-white text-[10px] font-black uppercase tracking-wider py-2 px-3 rounded-lg flex items-center justify-center space-x-2 transition-colors shadow-sm"
                            >
                              <Map className="w-3.5 h-3.5" />
                              <span>Update Lokasi Otomatis (GPS Presisi)</span>
                            </button>
                            {locationStatus && (
                              <p className={`text-[9px] text-center font-bold font-sans animate-pulse ${
                                locationStatus.includes('Gagal') || locationStatus.includes('tidak didukung')
                                  ? 'text-red-500' 
                                  : locationStatus.includes('Sukses') 
                                    ? 'text-emerald-600' 
                                    : 'text-indigo-600'
                              }`}>
                                {locationStatus}
                              </p>
                            )}
                            <p className="text-[8px] text-slate-400 text-center leading-normal">
                              *Rekomendasi: Lakukan update lokasi langsung dari smartphone/perangkat di lingkungan sekolah agar modul GPS merekam koordinat yang benar-benar presisi.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right block: Visi Misi */}
                  <div className="space-y-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                      <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider block inline-flex items-center space-x-1">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        <span>Visi Sekolah</span>
                      </span>
                      <p className="text-xs text-slate-700 italic font-medium bg-white p-3 rounded-lg border border-slate-150 leading-relaxed shadow-sm">
                        "{activeProfile.visi}"
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                      <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider block inline-flex items-center space-x-1">
                        <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                        <span>Misi Sekolah</span>
                      </span>
                      <div className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-150 whitespace-pre-line leading-relaxed shadow-sm">
                        {activeProfile.misi}
                      </div>
                    </div>
                  </div>
                </div>

                {/* REKAPITULASI SDM SEKOLAH */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-indigo-950 tracking-wider flex items-center space-x-1.5">
                      <Users className="w-4 h-4 text-indigo-600" />
                      <span>Rekapitulasi SDM Lembaga ({selectedSchool})</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-200/50 px-2.5 py-1 rounded-full">
                      Total Personel: {kepalaCount + activeTeachers.length + activeStaffs.length} Orang
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Card Kepala Sekolah */}
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-3">
                      <div className="p-2.5 bg-amber-50 text-amber-600 rounded-lg">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Kepala Sekolah</span>
                        <span className="text-lg font-black text-slate-800 font-mono">
                          {kepalaCount} <span className="text-xs font-medium text-slate-500">Orang</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Guru */}
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-3">
                      <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Guru Pengajar</span>
                        <span className="text-lg font-black text-slate-800 font-mono">
                          {activeTeachers.length} <span className="text-xs font-medium text-slate-500">Orang</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Pegawai */}
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-3">
                      <div className="p-2.5 bg-purple-50 text-purple-600 rounded-lg">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Kependidikan (TAS)</span>
                        <span className="text-lg font-black text-slate-800 font-mono">
                          {activeStaffs.length} <span className="text-xs font-medium text-slate-500">Orang</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Visual Progress Breakdown Chart */}
                  <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                      <span>Proporsi Distribusi Personel</span>
                      <span className="text-[10px] text-indigo-600 uppercase font-extrabold tracking-wider">Visualisasi Grafik Batang</span>
                    </div>
                    
                    <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
                      {/* Segment Kepala Sekolah */}
                      {kepalaCount > 0 && (
                        <div 
                          className="bg-amber-400 h-full transition-all duration-500" 
                          style={{ width: `${(kepalaCount / (kepalaCount + activeTeachers.length + activeStaffs.length || 1)) * 100}%` }}
                          title={`Kepala Sekolah: ${kepalaCount}`}
                        ></div>
                      )}
                      {/* Segment Guru */}
                      {activeTeachers.length > 0 && (
                        <div 
                          className="bg-indigo-600 h-full transition-all duration-500" 
                          style={{ width: `${(activeTeachers.length / (kepalaCount + activeTeachers.length + activeStaffs.length || 1)) * 100}%` }}
                          title={`Guru: ${activeTeachers.length}`}
                        ></div>
                      )}
                      {/* Segment Pegawai */}
                      {activeStaffs.length > 0 && (
                        <div 
                          className="bg-purple-500 h-full transition-all duration-500" 
                          style={{ width: `${(activeStaffs.length / (kepalaCount + activeTeachers.length + activeStaffs.length || 1)) * 100}%` }}
                          title={`Pegawai: ${activeStaffs.length}`}
                        ></div>
                      )}
                    </div>

                    {/* Legend Indicator */}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-[10px] font-semibold text-slate-500 justify-between">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 bg-amber-400 rounded-full inline-block"></span>
                        <span>Kepala Sekolah ({kepalaCount > 0 ? Math.round((kepalaCount / (kepalaCount + activeTeachers.length + activeStaffs.length || 1)) * 100) : '0'}%)</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full inline-block"></span>
                        <span>Guru Pengajar ({Math.round((activeTeachers.length / (kepalaCount + activeTeachers.length + activeStaffs.length || 1)) * 100)}%)</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 bg-purple-500 rounded-full inline-block"></span>
                        <span>Tenaga Kependidikan ({Math.round((activeStaffs.length / (kepalaCount + activeTeachers.length + activeStaffs.length || 1)) * 100)}%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick link to Laporan Bulanan */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-3 bg-amber-100 text-amber-800 rounded-xl shrink-0 shadow-inner">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">Modul Laporan Bulanan Instansi</h4>
                      <p className="text-[10px] text-slate-500 font-medium mt-0.5 leading-relaxed">
                        Form penginputan dan rekapitulasi data Laporan Bulanan yang dikirim oleh Operator Sekolah dan divalidasi oleh Pengawas / Korwil Lalan.
                      </p>
                    </div>
                  </div>
                  {onNavigateToTab && (
                    <button
                      onClick={() => onNavigateToTab('laporan')}
                      className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition-colors shadow shrink-0 active:scale-95"
                    >
                      <span>Buka Laporan Bulanan</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Edit profile action button */}
                {canModifySchool(selectedSchool) && (
                  <div className="pt-4 flex justify-end border-t border-slate-100">
                    <button
                      onClick={handleOpenProfileModal}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center space-x-2 transition-colors shadow"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Ubah Profil & Visi Misi</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: KEPALA SEKOLAH */}
            {activeTab === 'kepala' && (
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-center md:items-start">
                  
                  {/* Foto Kepala Sekolah */}
                  <div className="relative group shrink-0">
                    <div className="w-36 h-48 rounded-xl bg-slate-200 border-2 border-slate-300 overflow-hidden shadow-md relative flex items-center justify-center">
                      {activeKepala.photoUrl ? (
                        <img 
                          src={activeKepala.photoUrl} 
                          alt="Foto Kepala Sekolah" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="text-slate-400 flex flex-col items-center justify-center space-y-1">
                          <User className="w-12 h-12" />
                          <span className="text-[9px] text-slate-500 uppercase font-black">Tidak Ada Foto</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Biodata metadata */}
                  <div className="flex-1 w-full space-y-4">
                    <div>
                      <span className="bg-slate-200 text-slate-600 text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded">
                        Kepala Satuan Pendidikan
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900 mt-1 uppercase">
                        {activeKepala.name}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-2">
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[9px]">Tempat Tanggal Lahir</span>
                          <span className="text-slate-800 font-medium">{activeKepala.birthPlaceDate}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[9px]">NIK (Nomor Induk Kependudukan)</span>
                          <span className="text-slate-800 font-mono font-medium">{activeKepala.nik}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[9px]">NIP / No Pegawai</span>
                          <span className="text-slate-800 font-mono font-medium">{activeKepala.nip}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[9px]">Pangkat & Golongan</span>
                          <span className="text-slate-800 font-medium">{activeKepala.pangkatGolongan}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[9px]">Jabatan Struktural</span>
                          <span className="text-slate-800 font-medium">{activeKepala.jabatan}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[9px]">Tanggal SK Kepala Sekolah</span>
                          <span className="text-slate-800 font-mono font-medium inline-flex items-center space-x-1">
                            <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            <span>{activeKepala.skTanggal ? new Date(activeKepala.skTanggal).toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'}) : '-'}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Edit Kepala Sekolah action button */}
                {canModifySchool(selectedSchool) && (
                  <div className="pt-4 flex justify-end border-t border-slate-100">
                    <button
                      onClick={handleOpenKepalaModal}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center space-x-2 transition-colors shadow"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Ubah Data Kepala Sekolah & Foto</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: DATA GURU */}
            {activeTab === 'guru' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Daftar Guru Pengajar ({activeTeachers.length} Orang)
                  </span>

                  {canModifySchool(selectedSchool) && (
                    <button
                      onClick={handleOpenAddTeacher}
                      className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase tracking-wider px-3.5 py-2 rounded-lg flex items-center space-x-1.5 transition-colors shadow"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Tambah Guru</span>
                    </button>
                  )}
                </div>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
                          <th className="py-3 px-4">Nama Guru</th>
                          <th className="py-3 px-4">TTL & NIK</th>
                          <th className="py-3 px-4">NIP & Golongan</th>
                          <th className="py-3 px-4">Jabatan Tugas</th>
                          <th className="py-3 px-4">Tugas Mengajar</th>
                          <th className="py-3 px-4">Kepegawaian</th>
                          {canModifySchool(selectedSchool) && <th className="py-3 px-4 text-center">Aksi</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeTeachers.length > 0 ? (
                          activeTeachers.map((t) => (
                            <tr key={t.id} className="hover:bg-slate-50/80 transition-colors text-xs text-slate-700">
                              <td className="py-3.5 px-4 font-extrabold text-slate-900 uppercase">
                                {t.name}
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="block font-medium">{t.birthPlaceDate}</span>
                                <span className="block text-[10px] text-slate-400 font-mono">NIK: {t.nik}</span>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="block font-mono font-bold text-indigo-900">{t.nip}</span>
                                <span className="block text-[10px] text-slate-400">Pangkat: {t.pangkatGolongan}</span>
                              </td>
                              <td className="py-3.5 px-4 font-bold text-slate-800">
                                {t.jabatan}
                              </td>
                              <td className="py-3.5 px-4 text-slate-700 font-semibold">
                                {t.tugasMengajar || '-'}
                              </td>
                              <td className="py-3.5 px-4">
                                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                                  t.jenisPegawai === 'PNS' 
                                    ? 'bg-blue-100 text-blue-800' 
                                    : t.jenisPegawai === 'PPPK' 
                                      ? 'bg-purple-100 text-purple-800' 
                                      : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {t.jenisPegawai}
                                </span>
                              </td>
                              {canModifySchool(selectedSchool) && (
                                <td className="py-3.5 px-4 text-center">
                                  <div className="flex items-center justify-center space-x-2">
                                    <button
                                      onClick={() => handleOpenEditTeacher(t)}
                                      className="p-1 hover:bg-indigo-50 text-indigo-600 rounded transition-colors"
                                      title="Ubah data"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteTeacher(t.id, t.name)}
                                      className="p-1 hover:bg-red-50 text-red-600 rounded transition-colors"
                                      title="Hapus data"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              )}
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={7} className="py-8 text-center text-slate-400">
                              Belum ada guru yang terdaftar untuk sekolah ini.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: DATA PEGAWAI (TAS) */}
            {activeTab === 'pegawai' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Daftar Tenaga Kependidikan ({activeStaffs.length} Orang)
                  </span>

                  {canModifySchool(selectedSchool) && (
                    <button
                      onClick={handleOpenAddStaff}
                      className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase tracking-wider px-3.5 py-2 rounded-lg flex items-center space-x-1.5 transition-colors shadow"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Tambah Pegawai</span>
                    </button>
                  )}
                </div>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
                          <th className="py-3 px-4">Nama Pegawai</th>
                          <th className="py-3 px-4">TTL & NIK</th>
                          <th className="py-3 px-4">NIP & Golongan</th>
                          <th className="py-3 px-4">Tugas Jabatan</th>
                          <th className="py-3 px-4">Kepegawaian</th>
                          {canModifySchool(selectedSchool) && <th className="py-3 px-4 text-center">Aksi</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeStaffs.length > 0 ? (
                          activeStaffs.map((s) => (
                            <tr key={s.id} className="hover:bg-slate-50/80 transition-colors text-xs text-slate-700">
                              <td className="py-3.5 px-4 font-extrabold text-slate-900 uppercase">
                                {s.name}
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="block font-medium">{s.birthPlaceDate}</span>
                                <span className="block text-[10px] text-slate-400 font-mono">NIK: {s.nik}</span>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="block font-mono font-bold text-indigo-900">{s.nip}</span>
                                <span className="block text-[10px] text-slate-400">Pangkat: {s.pangkatGolongan}</span>
                              </td>
                              <td className="py-3.5 px-4 font-bold text-slate-800">
                                {s.jabatan}
                              </td>
                              <td className="py-3.5 px-4">
                                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                                  s.jenisPegawai === 'PNS' 
                                    ? 'bg-blue-100 text-blue-800' 
                                    : s.jenisPegawai === 'PPPK' 
                                      ? 'bg-purple-100 text-purple-800' 
                                      : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {s.jenisPegawai}
                                </span>
                              </td>
                              {canModifySchool(selectedSchool) && (
                                <td className="py-3.5 px-4 text-center">
                                  <div className="flex items-center justify-center space-x-2">
                                    <button
                                      onClick={() => handleOpenEditStaff(s)}
                                      className="p-1 hover:bg-indigo-50 text-indigo-600 rounded transition-colors"
                                      title="Ubah data"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteStaff(s.id, s.name)}
                                      className="p-1 hover:bg-red-50 text-red-600 rounded transition-colors"
                                      title="Hapus data"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              )}
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={6} className="py-8 text-center text-slate-400">
                              Belum ada tenaga kependidikan terdaftar untuk sekolah ini.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* --- FORM DIALOG MODALS --- */}

      {/* 1. Modal Profil Sekolah */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-2xl overflow-hidden">
            <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500">
              <h3 className="text-sm font-black uppercase tracking-wider inline-flex items-center space-x-2">
                <School className="w-4 h-4 text-amber-400" />
                <span>Ubah Profil Sekolah: {selectedSchool}</span>
              </h3>
              <button onClick={() => setShowProfileModal(false)} className="text-slate-300 hover:text-white p-1 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="p-6 space-y-4 max-h-[500px] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">NPSN</label>
                  <input
                    type="text"
                    required
                    value={formNpsn}
                    onChange={(e) => setFormNpsn(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Alamat Desa (Polder)</label>
                  <input
                    type="text"
                    required
                    value={formAlamatDesa}
                    onChange={(e) => setFormAlamatDesa(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Kecamatan</label>
                  <input
                    type="text"
                    required
                    value={formKecamatan}
                    onChange={(e) => setFormKecamatan(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Kabupaten</label>
                  <input
                    type="text"
                    required
                    value={formKabupaten}
                    onChange={(e) => setFormKabupaten(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Visi Sekolah</label>
                <textarea
                  required
                  rows={2}
                  value={formVisi}
                  onChange={(e) => setFormVisi(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Misi Sekolah (Gunakan Baris Baru)</label>
                <textarea
                  required
                  rows={4}
                  value={formMisi}
                  onChange={(e) => setFormMisi(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-medium font-sans"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Lintang (Latitude)</label>
                  <input
                    type="number"
                    step="any"
                    placeholder="Contoh: -2.3000"
                    value={formLatitude}
                    onChange={(e) => setFormLatitude(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Bujur (Longitude)</label>
                  <input
                    type="number"
                    step="any"
                    placeholder="Contoh: 104.3000"
                    value={formLongitude}
                    onChange={(e) => setFormLongitude(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Google Maps Embed URL / Iframe Link</label>
                <input
                  type="text"
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  value={formMapsUrl}
                  onChange={(e) => setFormMapsUrl(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                />
                <span className="text-[9px] text-slate-400 font-sans">Salin link embed 'src' dari fitur Google Maps Share - Embed map. Atau biarkan kosong jika Anda menggunakan koordinat Lintang & Bujur di atas.</span>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="flex-1 border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-black uppercase py-2.5 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase py-2.5 rounded-lg flex items-center justify-center space-x-1 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Modal Kepala Sekolah */}
      {showKepalaModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-lg overflow-hidden">
            <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500">
              <h3 className="text-sm font-black uppercase tracking-wider inline-flex items-center space-x-2">
                <User className="w-4 h-4 text-amber-400" />
                <span>Ubah Data Kepala Sekolah: {selectedSchool}</span>
              </h3>
              <button onClick={() => setShowKepalaModal(false)} className="text-slate-300 hover:text-white p-1 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveKepala} className="p-6 space-y-4 max-h-[500px] overflow-y-auto">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={formKepalaName}
                  onChange={(e) => setFormKepalaName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-extrabold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tempat Tanggal Lahir</label>
                  <input
                    type="text"
                    required
                    value={formKepalaBirth}
                    onChange={(e) => setFormKepalaBirth(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tanggal SK Jabatan</label>
                  <input
                    type="date"
                    required
                    value={formKepalaSk}
                    onChange={(e) => setFormKepalaSk(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">NIK</label>
                  <input
                    type="text"
                    required
                    value={formKepalaNik}
                    onChange={(e) => setFormKepalaNik(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">NIP (Tulis '-' jika Non-PNS)</label>
                  <input
                    type="text"
                    required
                    value={formKepalaNip}
                    onChange={(e) => setFormKepalaNip(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Pangkat / Golongan</label>
                  <input
                    type="text"
                    required
                    value={formKepalaPangkat}
                    onChange={(e) => setFormKepalaPangkat(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Jabatan</label>
                  <input
                    type="text"
                    required
                    value={formKepalaJabatan}
                    onChange={(e) => setFormKepalaJabatan(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>
              </div>

              {/* Upload Foto Kepala Sekolah */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-wider text-indigo-950 block">Upload Foto Kepala Sekolah</label>
                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 bg-slate-200 rounded border border-slate-300 overflow-hidden flex items-center justify-center shrink-0">
                    {formKepalaPhoto ? (
                      <img src={formKepalaPhoto} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="w-6 h-6 text-slate-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      id="kepala-photo-input"
                    />
                    <label
                      htmlFor="kepala-photo-input"
                      className="inline-flex items-center space-x-1 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-[11px] font-extrabold uppercase px-3 py-2 rounded-lg cursor-pointer transition-colors shadow-sm"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Pilih Foto</span>
                    </label>
                    <span className="text-[9px] text-slate-400 block mt-1">Gunakan file JPEG/PNG dengan aspek rasio portrait (max 2MB)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowKepalaModal(false)}
                  className="flex-1 border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-black uppercase py-2.5 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase py-2.5 rounded-lg flex items-center justify-center space-x-1 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Kepala Sekolah</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Modal Guru */}
      {showTeacherModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-lg overflow-hidden">
            <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500">
              <h3 className="text-sm font-black uppercase tracking-wider inline-flex items-center space-x-2">
                <Users className="w-4 h-4 text-amber-400" />
                <span>{editingTeacher ? 'Edit Data Guru' : 'Tambah Guru Pengajar'}</span>
              </h3>
              <button onClick={() => setShowTeacherModal(false)} className="text-slate-300 hover:text-white p-1 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTeacher} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dra. Sri Lestari, M.Pd."
                  value={formTeacherName}
                  onChange={(e) => setFormTeacherName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-extrabold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tempat Tanggal Lahir</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lalan, 15 Juli 1985"
                    value={formTeacherBirth}
                    onChange={(e) => setFormTeacherBirth(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Jenis Kepegawaian</label>
                  <select
                    value={formTeacherJenis}
                    onChange={(e) => setFormTeacherJenis(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-bold"
                  >
                    <option value="PNS">PNS</option>
                    <option value="CPNS">CPNS</option>
                    <option value="PPPK">PPPK</option>
                    <option value="Paruh Waktu">Paruh Waktu</option>
                    <option value="Honor">Honor</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">NIK (16 Digit)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1606..."
                    value={formTeacherNik}
                    onChange={(e) => setFormTeacherNik(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">NIP (Tulis '-' jika Non-PNS/PPPK)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1985..."
                    value={formTeacherNip}
                    onChange={(e) => setFormTeacherNip(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Pangkat / Golongan</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Penata - III/c (atau '-' jika Honor)"
                    value={formTeacherPangkat}
                    onChange={(e) => setFormTeacherPangkat(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tugas Jabatan</label>
                  <select
                    value={formTeacherJabatan}
                    onChange={(e) => setFormTeacherJabatan(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-bold"
                  >
                    <option value="Guru Kelas">Guru Kelas</option>
                    <option value="Guru Mapel">Guru Mapel</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tugas Mengajar (Ketik Bebas)</label>
                <input
                  type="text"
                  placeholder="e.g. Guru Kelas 1 s.d. 6, PJOK, PAI, Kelas A, Kelas B, dsb."
                  value={formTeacherTugas}
                  onChange={(e) => setFormTeacherTugas(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-semibold"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowTeacherModal(false)}
                  className="flex-1 border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-black uppercase py-2.5 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase py-2.5 rounded-lg flex items-center justify-center space-x-1 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Data Guru</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Modal Pegawai (Tenaga Kependidikan) */}
      {showStaffModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-lg overflow-hidden">
            <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500">
              <h3 className="text-sm font-black uppercase tracking-wider inline-flex items-center space-x-2">
                <Briefcase className="w-4 h-4 text-amber-400" />
                <span>{editingStaff ? 'Edit Data Pegawai' : 'Tambah Tenaga Kependidikan'}</span>
              </h3>
              <button onClick={() => setShowStaffModal(false)} className="text-slate-300 hover:text-white p-1 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveStaff} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hendra Saputra"
                  value={formStaffName}
                  onChange={(e) => setFormStaffName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-extrabold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tempat Tanggal Lahir</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sekayu, 4 Maret 1993"
                    value={formStaffBirth}
                    onChange={(e) => setFormStaffBirth(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Jenis Kepegawaian</label>
                  <select
                    value={formStaffJenis}
                    onChange={(e) => setFormStaffJenis(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-bold"
                  >
                    <option value="PNS">PNS</option>
                    <option value="CPNS">CPNS</option>
                    <option value="PPPK">PPPK</option>
                    <option value="Paruh Waktu">Paruh Waktu</option>
                    <option value="Honor">Honor</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">NIK</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1606..."
                    value={formStaffNik}
                    onChange={(e) => setFormStaffNik(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">NIP (Tulis '-' jika Non-PNS)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. -"
                    value={formStaffNip}
                    onChange={(e) => setFormStaffNip(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Pangkat / Golongan</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. -"
                    value={formStaffPangkat}
                    onChange={(e) => setFormStaffPangkat(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Jabatan Tugas</label>
                  <select
                    value={formStaffJabatan}
                    onChange={(e) => setFormStaffJabatan(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-bold"
                  >
                    <option value="Operator Sekolah">Operator Sekolah</option>
                    <option value="Pengadministrasi Perkantoran">Pengadministrasi Perkantoran</option>
                    <option value="Pengelola Layanan Operasional">Pengelola Layanan Operasional</option>
                    <option value="Penjaga Sekolah">Penjaga Sekolah</option>
                    <option value="Tenaga Perpustakaan">Tenaga Perpustakaan</option>
                    <option value="Tenaga Administrasi/TU">Tenaga Administrasi/TU</option>
                    <option value="Tenaga Laboratorium">Tenaga Laboratorium</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowStaffModal(false)}
                  className="flex-1 border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-black uppercase py-2.5 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase py-2.5 rounded-lg flex items-center justify-center space-x-1 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Data Pegawai</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
