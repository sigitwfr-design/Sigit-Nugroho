export type SchoolLevel = 'PAUD' | 'SD' | 'SMP';
export type TeacherStatus = 'PNS' | 'PPPK' | 'Honorer';
export type AnnouncementType = 'Operational' | 'News' | 'Circular';
export type InspectorActivityType = 'Academic' | 'Managerial' | 'Monitoring';

export interface Teacher {
  id: string;
  name: string;
  nip: string; // or '-' if honorer
  school: string;
  level: SchoolLevel;
  status: TeacherStatus;
  subjectOrClass: string;
  phone: string;
  email: string;
  gender: 'Laki-laki' | 'Perempuan';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: AnnouncementType;
  date: string;
  author: string;
  isPinned: boolean;
}

export interface MonthlyTeacherReport {
  id: string;
  name: string;
  nip: string;
  gender: 'L' | 'P';
  birthPlaceDate: string;
  agama: string;
  pangkatGolongan: string;
  tmt: string;
  masaKerjaTahun: number;
  masaKerjaBulan: number;
  pendidikanTerakhir: string;
  jabatan: string;
  jenisPegawai: 'PNS' | 'CPNS' | 'GTT' | 'PTT' | 'PPPK' | string; // PNS, CPNS, GTT, PTT etc
  jjmMinggu: number;
  absensi: {
    s: number; // Sakit
    i: number; // Izin
    a: number; // Alpa
  };
  keterangan: string;
}

export interface StudentClassDetail {
  kelas: string; // "I", "II", "III", "IV", "V", "VI"
  ages: { [key: string]: number }; // keys: "5", "6", "7", "8", "9", "10", "11", "12", "13", ">13"
  agama: {
    islam: { L: number; P: number };
    kristen: { L: number; P: number };
    katholik: { L: number; P: number };
    hindu: { L: number; P: number };
    budha: { L: number; P: number };
    lainnya: { L: number; P: number };
  };
}

export interface StudentRowData {
  jenjang: { [kelas: string]: { L: number; P: number } }; // "I" to "VI"
  umur: { [key: string]: number }; // keys: "5" to ">13"
  agama: {
    islam: { L: number; P: number };
    kristen: { L: number; P: number };
    katholik: { L: number; P: number };
    hindu: { L: number; P: number };
    budha: { L: number; P: number };
    lainnya: { L: number; P: number };
  };
}

export interface StudentStatusReport {
  rombelCount: number; // e.g., 2
  awalBulanLaluWni: StudentRowData;
  awalBulanLaluWna: StudentRowData;
  keluarBulanIniWni: StudentRowData;
  keluarBulanIniWna: StudentRowData;
  masukBulanIniWni: StudentRowData;
  masukBulanIniWna: StudentRowData;
  // Ketidakhadiran
  ketidakhadiran: {
    sakit: { [kelas: string]: number }; // "I" to "VI"
    izin: { [kelas: string]: number };
    alfa: { [kelas: string]: number };
  };
  // Class-by-class age and religion breakdown
  classDetails: { [kelas: string]: StudentClassDetail };
}

export interface MonthlyReport {
  id: string;
  schoolName: string;
  level: SchoolLevel;
  month: string; // e.g., "Juli"
  year: number;
  submittedAt: string;
  submittedBy: string;
  // Student statistics
  studentCountMale: number;
  studentCountFemale: number;
  // Teacher statistics
  teacherCount: number;
  teacherAttendanceRecap: number; // percentage
  // Facilities & Operational
  facilityStatus: 'Baik' | 'Cukup' | 'Kurang';
  operationalStatus: string;
  constraints: string;
  actionRequired: string;
  // Keadaan Guru & Pegawai detailed report
  teacherReports?: MonthlyTeacherReport[];
  // Keadaan Siswa detailed report
  studentStatusReport?: StudentStatusReport;
  // Sarpras (Format 3) detailed report
  sarprasReport?: SarprasReport;
}

export interface RoomCondition {
  baik: number;
  rusakRingan: number;
  rusakBerat: number;
}

export interface PaudSarpras {
  luasTanah: number;
  luasBangunan: number;
  jumlahRuangan: number;
  jenisRuang: {
    ruangBermainBelajar: number;
    ruangTidurIstirahat: number;
    ruangTunggu: number;
    kamarMandiWc: number;
    ruangSerbaGuna: number;
    dapur: number;
    kantor: number;
    gudang: number;
    lainnya: string;
  };
  perabotan: {
    rakMainan: number;
    lemari: number;
    lokerTempatBarangAnak: number;
    papanTulis: number;
    papanTempel: number;
    tikarKarpet: number;
    mejaKursiPendidik: number;
    mejaKursiAnak: number;
    rakSepatu: number;
    jamDindingTongSampahPlang: number;
  };
  alatMainLuar: {
    ayunan: number;
    perosotan: number;
    jungkitan: number;
    mangkokPutar: number;
    balokUnit: number;
    bakPasir: number;
    tanggaMajemuk: number;
    titian: number;
  };
  alatMainDalam: {
    lego: number;
    boneka: number;
    alatMusik: number;
    microplay: number;
    buahBuahanImitasi: number;
    balokLainnya: number;
    puzzle: number;
    alatPertukangan: number;
    merjanRonce: number;
    alatMemasakCelemek: number;
    neracaTimbangan: number;
  };
}

export interface SdSmpSarpras {
  rooms: { [roomName: string]: RoomCondition };
  tanah: {
    statusTanah: string;
    luasTanah: number;
    luasBangunan: number;
    luasPekarangan: number;
    luasKebunSekolah: number;
  };
}

export interface SarprasReport {
  paud?: PaudSarpras;
  sdSmp?: SdSmpSarpras;
}

export interface InspectorActivity {
  id: string;
  title: string;
  date: string;
  schoolVisited: string;
  type: InspectorActivityType;
  notes: string;
  recommendations: string;
  reporterName: string;
}

export interface SiPawasInstrument {
  id: string;
  visitDate: string;
  schoolName: string;
  headmasterName: string;
  level: SchoolLevel;
  // Score parameters
  managerialScore: number; // 0-100
  academicScore: number; // 0-100
  // Checklist for standard items
  checklist: {
    hasKurikulum: boolean;
    hasRpp: boolean;
    hasAbsensi: boolean;
    hasBukuInduk: boolean;
    hasEvaluasiBelajar: boolean;
    hasSarprasAdequate: boolean;
  };
  findings: string;
  recommendations: string;
  inspectorName: string;
}

export interface UserSession {
  role: 'Korwil' | 'Admin Korwil' | 'Pengawas' | 'Sekolah' | 'Guest';
  schoolName?: string;
  schoolLevel?: SchoolLevel;
}

export interface SystemAccount {
  id: string;
  username: string;
  passwordPin: string;
  role: 'Korwil' | 'Admin Korwil' | 'Pengawas' | 'Sekolah';
  schoolName?: string;
  schoolLevel?: SchoolLevel;
}

export interface SchoolProfile {
  schoolName: string;
  npsn: string;
  level: SchoolLevel;
  visi: string;
  misi: string;
  alamatDesa: string;
  kecamatan: string;
  kabupaten: string;
  mapsUrl: string;
  latitude?: number;
  longitude?: number;
}

export interface KepalaSekolah {
  schoolName: string;
  name: string;
  birthPlaceDate: string;
  nik: string;
  nip: string;
  pangkatGolongan: string;
  jabatan: string;
  skTanggal: string;
  photoUrl?: string;
}

export interface SchoolTeacher {
  id: string;
  schoolName: string;
  name: string;
  birthPlaceDate: string;
  nik: string;
  nip: string;
  pangkatGolongan: string;
  jabatan: 'Guru Kelas' | 'Guru Mapel' | string;
  jenisPegawai: 'PNS' | 'CPNS' | 'PPPK' | 'Paruh Waktu' | 'Honor' | string;
  tugasMengajar?: string;
  // Extra properties for Format 1 Laporan Bulanan
  gender?: 'L' | 'P';
  agama?: string;
  tmt?: string;
  masaKerjaTahun?: number;
  masaKerjaBulan?: number;
  pendidikanTerakhir?: string;
  jjmMinggu?: number;
  keterangan?: string;
}

export interface SchoolStaff {
  id: string;
  schoolName: string;
  name: string;
  birthPlaceDate: string;
  nik: string;
  nip: string;
  pangkatGolongan: string;
  jabatan: 'Pengadministrasi Perkantoran' | 'Pengelola Layanan Operasional' | 'Penjaga Sekolah' | 'Tenaga Perpustakaan' | 'Tenaga Administrasi/TU' | 'Tenaga Laboratorium' | 'Operator Sekolah' | string;
  jenisPegawai: 'PNS' | 'CPNS' | 'PPPK' | 'Paruh Waktu' | 'Honor' | string;
  // Extra properties for Format 1 Laporan Bulanan
  gender?: 'L' | 'P';
  agama?: string;
  tmt?: string;
  masaKerjaTahun?: number;
  masaKerjaBulan?: number;
  pendidikanTerakhir?: string;
  jjmMinggu?: number;
  keterangan?: string;
}

