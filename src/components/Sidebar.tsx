import React, { useState, useRef, useEffect } from 'react';
import { 
  School, 
  MapPin, 
  ShieldCheck, 
  User, 
  Users, 
  FileText, 
  Bell, 
  Menu, 
  X,
  ChevronRight,
  Globe,
  LogOut,
  Camera,
  Upload,
  RefreshCw,
  Lock,
  Key,
  Building2
} from 'lucide-react';
import { UserSession, SystemAccount } from '../types';
import { LALAN_SCHOOLS, SCHOOL_NPSN } from '../data/mockData';

interface SidebarProps {
  session: UserSession;
  onChangeSession: (session: UserSession) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  accounts: SystemAccount[];
}

export default function Sidebar({ session, onChangeSession, activeTab, setActiveTab, accounts }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const [appLogo, setAppLogo] = useState<string | null>(() => {
    return localStorage.getItem('LALAN_APP_LOGO');
  });

  const getProfilePhotoKey = (role: string, schoolName?: string) => {
    if (role === 'Guest' || role === 'Korwil') {
      return 'LALAN_PROFILE_PHOTO_Korwil';
    }
    if (role === 'Sekolah') {
      return `LALAN_PROFILE_PHOTO_Sekolah_${schoolName || ''}`;
    }
    return `LALAN_PROFILE_PHOTO_${role}`;
  };

  const [profilePhoto, setProfilePhoto] = useState<string | null>(() => {
    return localStorage.getItem(getProfilePhotoKey(session.role, session.schoolName));
  });

  const logoInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  // Sync profile photo with selected user role
  useEffect(() => {
    setProfilePhoto(localStorage.getItem(getProfilePhotoKey(session.role, session.schoolName)));
  }, [session.role, session.schoolName]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file logo terlalu besar. Maksimal 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('LALAN_APP_LOGO', base64String);
        setAppLogo(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file foto terlalu besar. Maksimal 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const key = getProfilePhotoKey(session.role, session.schoolName);
        localStorage.setItem(key, base64String);
        setProfilePhoto(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetLogo = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering file selection
    if (confirm('Apakah Anda yakin ingin mengembalikan logo ke default?')) {
      localStorage.removeItem('LALAN_APP_LOGO');
      setAppLogo(null);
    }
  };

  const resetPhoto = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering file selection
    if (confirm('Apakah Anda yakin ingin menghapus foto profil ini?')) {
      const key = getProfilePhotoKey(session.role, session.schoolName);
      localStorage.removeItem(key);
      setProfilePhoto(null);
    }
  };

  // Login modal and credentials state
  const [showLoginConfirmModal, setShowLoginConfirmModal] = useState(false);
  const [showLogoutConfirmModal, setShowLogoutConfirmModal] = useState(false);
  const [pendingLoginRole, setPendingLoginRole] = useState<'Korwil' | 'Admin Korwil' | 'Pengawas' | 'Sekolah' | null>(null);

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedLoginRole, setSelectedLoginRole] = useState<'Korwil' | 'Admin Korwil' | 'Pengawas' | 'Sekolah'>('Korwil');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginSchoolName, setLoginSchoolName] = useState('SDN AGUNG JAYA');
  const [loginSchoolLevel, setLoginSchoolLevel] = useState<'PAUD' | 'SD' | 'SMP'>('SD');

  const handleRoleSelectTrigger = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const role = e.target.value as UserSession['role'];
    if (role === 'Guest') {
      setShowLogoutConfirmModal(true);
    } else {
      setPendingLoginRole(role as any);
      setShowLoginConfirmModal(true);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const u = usernameInput.trim().toLowerCase();
    const p = passwordInput;

    // Search accounts in the dynamic list
    const matched = accounts.find(
      acc => acc.username.toLowerCase() === u && 
             acc.passwordPin === p && 
             acc.role === selectedLoginRole
    );

    if (matched) {
      if (matched.role === 'Sekolah') {
        onChangeSession({
          role: 'Sekolah',
          schoolName: matched.schoolName || loginSchoolName,
          schoolLevel: matched.schoolLevel || loginSchoolLevel
        });
        setActiveTab('dataguru');
      } else {
        onChangeSession({ role: matched.role });
      }
      setShowLoginModal(false);
      setIsOpen(false);
    } else {
      setLoginError(`Username atau Password/PIN salah untuk peran ${selectedLoginRole}.`);
    }
  };

  const handleSchoolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const [level, name] = value.split('|');
    onChangeSession({
      role: 'Sekolah',
      schoolName: name,
      schoolLevel: level as any
    });
    setActiveTab('dataguru');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Beranda / Dashboard', icon: School },
    { id: 'profilkorwil', label: 'Profil Korwil Lalan', icon: User },
    { id: 'dataguru', label: 'Data Sekolah (PIDAS)', icon: Building2 },
    { id: 'laporan', label: 'Laporan Bulanan', icon: FileText },
    { id: 'sipawas', label: 'SI PAWAS (Pengawas)', icon: ShieldCheck },
    { id: 'pengumuman', label: 'Pengumuman & Berita', icon: Bell },
    { id: 'kelolaakun', label: 'Kelola Akun', icon: Key },
  ];

  // Get active user badge text and name
  const getUserDisplayName = () => {
    if (session.role === 'Guest') {
      return 'Bapak SIGIT NUGROHO, SPd';
    }
    if (session.role === 'Korwil') {
      return 'Bapak SIGIT NUGROHO, SPd';
    }
    if (session.role === 'Admin Korwil') {
      return 'Admin Kantor Korwil';
    }
    if (session.role === 'Pengawas') {
      return 'Tim Pengawas Lalan';
    }
    return session.schoolName || 'Operator Sekolah';
  };

  const getUserRoleLabel = () => {
    if (session.role === 'Guest') return 'Koordinator Wilayah (Korwil)';
    if (session.role === 'Korwil') return 'Koordinator Wilayah (Korwil)';
    if (session.role === 'Admin Korwil') return 'Admin Korwil';
    if (session.role === 'Pengawas') return 'Pengawas Sekolah';
    return `Operator ${session.schoolLevel || 'Sekolah'}`;
  };

  return (
    <>
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-indigo-900 text-white flex items-center justify-between px-4 py-3 shadow-md border-b-2 border-amber-500 w-full sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="p-1 bg-white text-indigo-900 rounded shadow-sm w-8 h-8 flex items-center justify-center overflow-hidden">
            {appLogo ? (
              <img src={appLogo} alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            ) : (
              <School className="w-5 h-5" />
            )}
          </div>
          <div>
            <h1 className="text-xs font-black tracking-wider uppercase">KORWIL LALAN</h1>
            <p className="text-[9px] text-indigo-200">Portal Layanan Pendidikan</p>
          </div>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-indigo-100 hover:text-white hover:bg-indigo-850 rounded focus:outline-none transition-colors"
          aria-label="Toggle Menu"
          id="toggle-mobile-sidebar"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Backdrop for Mobile Sidebar */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-indigo-950 text-slate-100 border-r-4 border-amber-500 flex flex-col justify-between shadow-2xl transition-transform duration-300 transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:sticky lg:h-screen lg:z-10`}
        id="app-sidebar"
      >
        <div className="flex flex-col flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-900 scrollbar-track-transparent">
          {/* Header Branding */}
          <div className="p-6 border-b border-indigo-900/60 bg-indigo-900/40">
            <div className="flex items-center space-x-3">
              <div className="relative group shrink-0">
                <div 
                  onClick={() => {
                    if (session.role === 'Korwil') {
                      logoInputRef.current?.click();
                    }
                  }}
                  className={`p-1 bg-white text-indigo-900 rounded-lg flex items-center justify-center shadow-md border-2 border-transparent transition-all overflow-hidden w-14 h-14 relative ${
                    session.role === 'Korwil' ? 'cursor-pointer hover:bg-indigo-50 hover:border-amber-400 group' : 'cursor-default'
                  }`}
                  title={session.role === 'Korwil' ? "Klik untuk mengunggah logo baru" : "Logo Dinas Pendidikan Kecamatan Lalan"}
                >
                  {appLogo ? (
                    <img 
                      src={appLogo} 
                      alt="Logo Aplikasi" 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <School className="w-8 h-8 text-indigo-900" />
                  )}
                  {/* Hover Overlay - only shown for Korwil */}
                  {session.role === 'Korwil' && (
                    <div className="absolute inset-0 bg-indigo-950/80 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity text-[9px] text-amber-400 font-bold uppercase tracking-wider text-center">
                      <Upload className="w-4 h-4 mb-0.5" />
                      <span>Upload</span>
                    </div>
                  )}
                </div>
                {/* Reset Logo Button - only shown for Korwil */}
                {appLogo && session.role === 'Korwil' && (
                  <button
                    onClick={resetLogo}
                    className="absolute -top-1.5 -right-1.5 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md hover:scale-110 transition-transform z-10"
                    title="Kembalikan logo default"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                  </button>
                )}
                <input 
                  type="file"
                  ref={logoInputRef}
                  onChange={handleLogoUpload}
                  accept="image/*"
                  className="hidden"
                  id="logo-upload-desktop"
                />
              </div>
              <div>
                <h1 className="text-base font-black tracking-tight text-white uppercase leading-tight font-sans">
                  PORTAL DIKBUD
                </h1>
                <p className="text-[10px] text-indigo-300 font-mono tracking-wider flex items-center mt-0.5 font-bold uppercase">
                  <MapPin className="w-3 h-3 mr-1 text-amber-400" />
                  KECAMATAN LALAN
                </p>
              </div>
            </div>
          </div>

          {/* User Info / Identity Profile Card */}
          <div className="mx-4 my-5 p-4 bg-indigo-900/30 rounded-lg border border-indigo-900 shadow-inner">
            <div className="flex items-center space-x-3">
              <div className="relative shrink-0">
                <div 
                  onClick={() => {
                    if (session.role !== 'Korwil') {
                      return;
                    }
                    photoInputRef.current?.click();
                  }}
                  className={`w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-indigo-950 font-bold uppercase shadow border-2 border-indigo-900 ${
                    session.role === 'Korwil' ? 'cursor-pointer hover:border-amber-400 group' : 'cursor-default'
                  } overflow-hidden relative`}
                  title={session.role === 'Korwil' ? "Klik untuk mengunggah foto profil baru" : "Foto Koordinator Wilayah Lalan"}
                >
                  {profilePhoto ? (
                    <img 
                      src={profilePhoto} 
                      alt="Foto Profil" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="text-sm font-black tracking-wider">
                      {session.role === 'Korwil' || session.role === 'Guest' ? 'SN' : session.role === 'Admin Korwil' ? 'AD' : session.role === 'Pengawas' ? 'PW' : 'OP'}
                    </span>
                  )}
                  {/* Hover Overlay */}
                  {session.role === 'Korwil' && (
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity text-[8px] text-amber-400 font-bold uppercase tracking-wider text-center">
                      <Camera className="w-4 h-4 mb-0.5" />
                      <span>Upload</span>
                    </div>
                  )}
                </div>
                {/* Reset Photo Button */}
                {profilePhoto && session.role === 'Korwil' && (
                  <button
                    onClick={resetPhoto}
                    className="absolute -top-1 -right-1 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md hover:scale-110 transition-transform z-10"
                    title="Hapus foto profil"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                  </button>
                )}
                <input 
                  type="file"
                  ref={photoInputRef}
                  onChange={handlePhotoUpload}
                  accept="image/*"
                  className="hidden"
                  id="photo-upload-desktop"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] text-amber-400 font-mono font-bold uppercase tracking-wider">{getUserRoleLabel()}</p>
                <h4 className="text-xs font-extrabold text-white truncate mt-0.5">{getUserDisplayName()}</h4>
              </div>
            </div>

            {/* Login / Logout Quick Button */}
            {session.role !== 'Guest' ? (
              <button
                onClick={() => {
                  setShowLogoutConfirmModal(true);
                }}
                className="w-full mt-3 bg-red-950/40 hover:bg-red-900/40 text-red-300 hover:text-white border border-red-900/60 text-[10px] font-bold uppercase tracking-widest py-2 rounded-lg flex items-center justify-center space-x-1.5 transition-all"
                id="btn-logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar (Logout)</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setPendingLoginRole('Korwil');
                  setShowLoginConfirmModal(true);
                }}
                className="w-full mt-3 bg-amber-500 hover:bg-amber-600 text-indigo-950 text-[10px] font-black uppercase tracking-widest py-2 rounded-lg flex items-center justify-center space-x-1.5 transition-all shadow-sm"
                id="btn-login"
              >
                <User className="w-3.5 h-3.5" />
                <span>Masuk (Login)</span>
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <div className="px-3 py-2 space-y-1">
            <p className="px-3 text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase mb-2">Menu Utama</p>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              // Custom locking logic based on role
              const isLockedForSchool = session.role === 'Sekolah' && item.id !== 'dashboard' && item.id !== 'laporan' && item.id !== 'dataguru';
              const isLockedForAccountManagement = item.id === 'kelolaakun' && session.role !== 'Korwil';
              const isLocked = isLockedForSchool || isLockedForAccountManagement;

              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => {
                    if (isLocked) {
                      if (isLockedForAccountManagement) {
                        alert('Akses Terbatas: Menu Kelola Akun hanya aktif dan dapat diakses saat login sebagai Korwil (Sigit Nugroho).');
                      } else {
                        alert('Akses Terbatas: Operator Sekolah hanya memiliki akses ke Dashboard, Laporan Bulanan, dan Data Sekolah (PIDAS).');
                      }
                      return;
                    }
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 text-xs uppercase tracking-wider font-extrabold rounded-md transition-all ${
                    isLocked
                      ? 'opacity-40 cursor-not-allowed text-indigo-300/60 hover:bg-transparent'
                      : isActive
                        ? 'bg-amber-500 text-indigo-950 shadow-md font-black translate-x-1'
                        : 'text-indigo-200 hover:bg-indigo-900/50 hover:text-white hover:translate-x-0.5'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isLocked ? 'text-indigo-400/50' : isActive ? 'text-indigo-950' : 'text-indigo-300 group-hover:text-white'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isLocked ? (
                    <Lock className="w-3.5 h-3.5 text-indigo-400/60" />
                  ) : (
                    isActive && <ChevronRight className="w-4 h-4 text-indigo-950" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Simulation Switcher Panel (Sticky or inline in sidebar) */}
          <div className="p-4 mt-6 border-t border-indigo-900/60 mx-3" id="simulation-panel">
            <p className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">Simulasi Pengguna</p>
            
            <div className="space-y-3">
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] text-indigo-300 font-bold uppercase">Pilih Peran:</label>
                <select
                  value={session.role}
                  onChange={handleRoleSelectTrigger}
                  className="bg-indigo-900/80 text-white text-xs rounded border border-indigo-800 py-2 px-2 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-400 w-full cursor-pointer"
                  id="role-select"
                >
                  <option value="Guest">Pengunjung / Belum Login (Read-Only)</option>
                  <option value="Korwil">Korwil (Bapak SIGIT NUGROHO)</option>
                  <option value="Admin Korwil">Admin Korwil Lalan</option>
                  <option value="Pengawas">Pengawas (SI PAWAS)</option>
                  <option value="Sekolah">Sekolah / PAUD / SD / SMP</option>
                </select>
              </div>

              {session.role === 'Sekolah' && (
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] text-indigo-300 font-bold uppercase">Ganti Satuan Pendidikan:</label>
                  <select
                    value={`${session.schoolLevel}|${session.schoolName}`}
                    onChange={handleSchoolChange}
                    className="bg-indigo-900/80 text-white text-xs rounded border border-indigo-800 py-2 px-2 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-400 w-full cursor-pointer max-w-full"
                    id="school-select"
                  >
                    <optgroup label="PAUD">
                      {LALAN_SCHOOLS.PAUD.map((sch) => (
                        <option key={sch} value={`PAUD|${sch}`}>
                          {sch} {SCHOOL_NPSN[sch] ? `(NPSN: ${SCHOOL_NPSN[sch]})` : ''}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="SD">
                      {LALAN_SCHOOLS.SD.map((sch) => (
                        <option key={sch} value={`SD|${sch}`}>
                          {sch} {SCHOOL_NPSN[sch] ? `(NPSN: ${SCHOOL_NPSN[sch]})` : ''}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="SMP">
                      {LALAN_SCHOOLS.SMP.map((sch) => (
                        <option key={sch} value={`SMP|${sch}`}>
                          {sch} {SCHOOL_NPSN[sch] ? `(NPSN: ${SCHOOL_NPSN[sch]})` : ''}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-indigo-900 bg-indigo-950/80 text-[10px] text-indigo-300 font-mono text-center space-y-1 shrink-0">
          <div className="flex items-center justify-center space-x-1">
            <Globe className="w-3 h-3 text-amber-400" />
            <span className="font-bold">DIKBUD MUBA</span>
          </div>
          <p className="opacity-80">Kab. Musi Banyuasin</p>
        </div>
      </aside>

      {/* MODAL LOGIN SISTEM */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all animate-fade-in" id="modal-login-sistem">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden transform transition-all duration-300 scale-100">
            {/* Header */}
            <div className="bg-indigo-950 text-white px-6 py-4 border-b-4 border-amber-500 relative">
              <h3 className="font-extrabold text-sm uppercase tracking-widest flex items-center text-white">
                <User className="w-5 h-5 mr-2 text-amber-400" />
                Masuk Sistem Layanan
              </h3>
              <p className="text-[10px] text-indigo-200 uppercase tracking-wider font-mono mt-0.5">KORWIL DIKBUD KECAMATAN LALAN</p>
              <button 
                onClick={() => {
                  setShowLoginModal(false);
                  setUsernameInput('');
                  setPasswordInput('');
                  setLoginError('');
                }}
                className="absolute right-4 top-4 text-indigo-300 hover:text-white font-bold text-lg"
              >
                &times;
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Peran Pengguna</label>
                <select
                  value={selectedLoginRole}
                  onChange={(e) => {
                    setSelectedLoginRole(e.target.value as any);
                    setLoginError('');
                  }}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-indigo-900 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="Korwil">Bapak SIGIT NUGROHO (Korwil)</option>
                  <option value="Admin Korwil">Admin Kantor Korwil</option>
                  <option value="Pengawas">Tim Pengawas Sekolah (SI PAWAS)</option>
                  <option value="Sekolah">Operator Sekolah (PAUD/SD/SMP)</option>
                </select>
              </div>

              {selectedLoginRole === 'Sekolah' && (
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Satuan Pendidikan</label>
                  <select
                    value={`${loginSchoolLevel}|${loginSchoolName}`}
                    onChange={(e) => {
                      const [level, name] = e.target.value.split('|');
                      setLoginSchoolLevel(level as any);
                      setLoginSchoolName(name);
                    }}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  >
                    <optgroup label="PAUD">
                      {LALAN_SCHOOLS.PAUD.map((sch) => (
                        <option key={sch} value={`PAUD|${sch}`}>{sch}</option>
                      ))}
                    </optgroup>
                    <optgroup label="SD">
                      {LALAN_SCHOOLS.SD.map((sch) => (
                        <option key={sch} value={`SD|${sch}`}>{sch}</option>
                      ))}
                    </optgroup>
                    <optgroup label="SMP">
                      {LALAN_SCHOOLS.SMP.map((sch) => (
                        <option key={sch} value={`SMP|${sch}`}>{sch}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Masukkan username Anda"
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Masukkan password Anda"
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {loginError && (
                <div className="bg-red-50 text-red-600 p-2.5 rounded-lg text-[11px] font-bold border border-red-100 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 mr-2 shrink-0 animate-pulse"></span>
                  <span>{loginError}</span>
                </div>
              )}

              {/* Helpful Helper box with login guidelines */}
              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 text-[10px] text-slate-500 space-y-1">
                <p className="font-extrabold text-indigo-950 uppercase tracking-wider mb-1 flex items-center">
                  <span className="w-2 h-2 rounded bg-amber-400 mr-1.5 inline-block"></span>
                  Petunjuk Akses (Simulasi)
                </p>
                {selectedLoginRole === 'Korwil' && (
                  <p>Gunakan Username: <strong className="text-indigo-900 font-mono">sigit.nugroho</strong> atau <strong className="text-indigo-900 font-mono">korwil</strong>, Password: <strong className="text-indigo-900 font-mono">lalan</strong></p>
                )}
                {selectedLoginRole === 'Admin Korwil' && (
                  <p>Gunakan Username: <strong className="text-indigo-900 font-mono">admin.korwil</strong> atau <strong className="text-indigo-900 font-mono">admin</strong>, Password: <strong className="text-indigo-900 font-mono">lalan</strong></p>
                )}
                {selectedLoginRole === 'Pengawas' && (
                  <p>Gunakan Username: <strong className="text-indigo-900 font-mono">pengawas</strong>, Password: <strong className="text-indigo-900 font-mono">lalan</strong></p>
                )}
                {selectedLoginRole === 'Sekolah' && (
                  <p>Gunakan Username: <strong className="text-indigo-900 font-mono">sekolah</strong> atau <strong className="text-indigo-900 font-mono">operator</strong>, Password: <strong className="text-indigo-900 font-mono">lalan</strong></p>
                )}
              </div>

              <div className="pt-2 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setUsernameInput('');
                    setPasswordInput('');
                    setLoginError('');
                  }}
                  className="bg-slate-150 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-indigo-950 hover:bg-indigo-900 text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors shadow"
                >
                  Masuk Sistem
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI LOGIN */}
      {showLoginConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all animate-fade-in" id="modal-konfirmasi-login">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden transform transition-all duration-300 scale-100">
            <div className="bg-amber-500 text-indigo-950 px-6 py-4 border-b-4 border-indigo-900 relative">
              <h3 className="font-extrabold text-sm uppercase tracking-widest flex items-center">
                <ShieldCheck className="w-5 h-5 mr-2 text-indigo-950" />
                Konfirmasi Masuk Sistem
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-700 leading-relaxed font-semibold text-center">
                "Anda akan masuk ke Portal Layanan Pendidikan Kecamatan Lalan. Silakan Pilih Peran Pengguna sesuai Jabatan Anda"
              </p>
              <div className="flex items-center justify-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginConfirmModal(false);
                    setPendingLoginRole(null);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors flex-1"
                >
                  Tidak (Tamu)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginConfirmModal(false);
                    if (pendingLoginRole) {
                      setSelectedLoginRole(pendingLoginRole);
                    }
                    setUsernameInput('');
                    setPasswordInput('');
                    setLoginError('');
                    setShowLoginModal(true);
                  }}
                  className="bg-indigo-950 hover:bg-indigo-900 text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors shadow flex-1 text-center"
                >
                  Ya, Masuk
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI LOGOUT */}
      {showLogoutConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all animate-fade-in" id="modal-konfirmasi-logout">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden transform transition-all duration-300 scale-100">
            <div className="bg-red-600 text-white px-6 py-4 border-b-4 border-red-800 relative">
              <h3 className="font-extrabold text-sm uppercase tracking-widest flex items-center">
                <LogOut className="w-5 h-5 mr-2 text-white animate-pulse" />
                Konfirmasi Keluar
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-700 leading-relaxed font-semibold text-center">
                "Yakin anda akan keluar dari Portal Layanan Pendidikan Kecamatan Lalan?"
              </p>
              <div className="flex items-center justify-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowLogoutConfirmModal(false);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors flex-1"
                >
                  Tidak (Lanjut)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLogoutConfirmModal(false);
                    onChangeSession({ role: 'Guest' });
                    setActiveTab('dashboard');
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors shadow flex-1 text-center"
                >
                  Ya, Keluar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
