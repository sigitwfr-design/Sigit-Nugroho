import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Send, 
  Plus, 
  CheckCircle, 
  X, 
  Building2, 
  Calendar, 
  Users, 
  AlertTriangle,
  ClipboardList,
  Eye,
  Check,
  Download,
  Printer,
  Edit2,
  Save,
  HelpCircle,
  GraduationCap
} from 'lucide-react';
import { 
  MonthlyReport, 
  SchoolLevel, 
  UserSession, 
  SchoolTeacher, 
  SchoolStaff, 
  KepalaSekolah, 
  SchoolProfile,
  MonthlyTeacherReport,
  StudentStatusReport,
  StudentRowData,
  StudentClassDetail,
  SarprasReport,
  RoomCondition
} from '../types';
import { LALAN_SCHOOLS, SCHOOL_NPSN } from '../data/mockData';

// Helper to detect school level from its name
const getSchoolLevel = (schoolName: string): SchoolLevel => {
  if (LALAN_SCHOOLS.PAUD.includes(schoolName)) return 'PAUD';
  if (LALAN_SCHOOLS.SMP.includes(schoolName)) return 'SMP';
  return 'SD'; // default fallback
};

const getKelasKeysForLevel = (level: SchoolLevel): string[] => {
  if (level === 'PAUD') return ["3 Th", "4 Th", "5 Th", "6 Th", ">6 Th"];
  if (level === 'SMP') return ["VII", "VIII", "IX"];
  return ["I", "II", "III", "IV", "V", "VI"]; // SD
};

const getAgeKeysForLevel = (level: SchoolLevel): string[] => {
  if (level === 'PAUD') return ["3", "4", "5", "6", ">6"];
  if (level === 'SMP') return ["11", "12", "13", "14", "15", "16", "17", ">17"];
  return ["5", "6", "7", "8", "9", "10", "11", "12", "13", ">13"]; // SD
};

// Helper to create empty or prefilled Student Status Report matching user uploaded image style
const createEmptyStudentStatusReport = (schoolName: string): StudentStatusReport => {
  const level = getSchoolLevel(schoolName);
  const kelasKeys = getKelasKeysForLevel(level);
  const ageKeys = getAgeKeysForLevel(level);
  
  const createEmptyRowData = (): StudentRowData => {
    const jenjang: { [kelas: string]: { L: number; P: number } } = {};
    kelasKeys.forEach(k => { jenjang[k] = { L: 0, P: 0 }; });
    
    const umur: { [key: string]: number } = {};
    ageKeys.forEach(a => { umur[a] = 0; });
    
    return {
      jenjang,
      umur,
      agama: {
        islam: { L: 0, P: 0 },
        kristen: { L: 0, P: 0 },
        katholik: { L: 0, P: 0 },
        hindu: { L: 0, P: 0 },
        budha: { L: 0, P: 0 },
        lainnya: { L: 0, P: 0 },
      }
    };
  };

  const classDetails: { [kelas: string]: StudentClassDetail } = {};
  kelasKeys.forEach(k => {
    const ages: { [key: string]: number } = {};
    ageKeys.forEach(a => { ages[a] = 0; });
    
    classDetails[k] = {
      kelas: k,
      ages,
      agama: {
        islam: { L: 0, P: 0 },
        kristen: { L: 0, P: 0 },
        katholik: { L: 0, P: 0 },
        hindu: { L: 0, P: 0 },
        budha: { L: 0, P: 0 },
        lainnya: { L: 0, P: 0 },
      }
    };
  });

  const report: StudentStatusReport = {
    rombelCount: schoolName === 'SDN 2 PERUMPUNG RAYA' ? 2 : level === 'SMP' ? 3 : level === 'PAUD' ? 1 : 6,
    awalBulanLaluWni: createEmptyRowData(),
    awalBulanLaluWna: createEmptyRowData(),
    keluarBulanIniWni: createEmptyRowData(),
    keluarBulanIniWna: createEmptyRowData(),
    masukBulanIniWni: createEmptyRowData(),
    masukBulanIniWna: createEmptyRowData(),
    ketidakhadiran: {
      sakit: {},
      izin: {},
      alfa: {},
    },
    classDetails,
  };

  kelasKeys.forEach(k => {
    report.ketidakhadiran.sakit[k] = 0;
    report.ketidakhadiran.izin[k] = 0;
    report.ketidakhadiran.alfa[k] = 0;
  });

  // Prefill default matching the user's uploaded image if schoolName is SDN 2 PERUMPUNG RAYA
  if (schoolName === 'SDN 2 PERUMPUNG RAYA') {
    // Awal bulan lalu WNI
    report.awalBulanLaluWni.jenjang["I"] = { L: 4, P: 3 };
    report.awalBulanLaluWni.jenjang["II"] = { L: 4, P: 3 };
    report.awalBulanLaluWni.umur["7"] = 12;
    report.awalBulanLaluWni.umur["8"] = 2;
    report.awalBulanLaluWni.agama.islam = { L: 8, P: 6 };

    // Class Details
    report.classDetails["I"].ages["7"] = 7;
    report.classDetails["I"].agama.islam = { L: 4, P: 3 };

    report.classDetails["II"].ages["7"] = 5;
    report.classDetails["II"].ages["8"] = 2;
    report.classDetails["II"].agama.islam = { L: 4, P: 3 };
  } else if (level === 'PAUD') {
    // Realistic PAUD defaults
    report.awalBulanLaluWni.jenjang["5 Th"] = { L: 4, P: 3 };
    report.awalBulanLaluWni.jenjang["6 Th"] = { L: 3, P: 2 };
    report.awalBulanLaluWni.jenjang[">6 Th"] = { L: 1, P: 1 };
    
    report.awalBulanLaluWni.umur["5"] = 7;
    report.awalBulanLaluWni.umur["6"] = 5;
    report.awalBulanLaluWni.umur[">6"] = 2;
    
    report.awalBulanLaluWni.agama.islam = { L: 8, P: 6 };
    
    kelasKeys.forEach(k => {
      if (report.classDetails[k]) {
        report.classDetails[k].ages["5"] = 4;
        report.classDetails[k].agama.islam = { L: 2, P: 2 };
      }
    });
  } else if (level === 'SMP') {
    // Realistic SMP defaults
    report.awalBulanLaluWni.jenjang["VII"] = { L: 5, P: 5 };
    report.awalBulanLaluWni.jenjang["VIII"] = { L: 4, P: 4 };
    report.awalBulanLaluWni.jenjang["IX"] = { L: 5, P: 5 };
    
    report.awalBulanLaluWni.umur["12"] = 10;
    report.awalBulanLaluWni.umur["13"] = 8;
    report.awalBulanLaluWni.umur["14"] = 10;
    
    report.awalBulanLaluWni.agama.islam = { L: 14, P: 14 };
    
    kelasKeys.forEach(k => {
      if (report.classDetails[k]) {
        report.classDetails[k].ages["12"] = 4;
        report.classDetails[k].agama.islam = { L: 3, P: 3 };
      }
    });
  } else {
    // Some basic dummy defaults for other schools so they don't look blank
    report.awalBulanLaluWni.jenjang["I"] = { L: 10, P: 12 };
    report.awalBulanLaluWni.jenjang["II"] = { L: 11, P: 10 };
    report.awalBulanLaluWni.jenjang["III"] = { L: 12, P: 11 };
    report.awalBulanLaluWni.jenjang["IV"] = { L: 14, P: 13 };
    report.awalBulanLaluWni.jenjang["V"] = { L: 15, P: 12 };
    report.awalBulanLaluWni.jenjang["VI"] = { L: 13, P: 15 };
    
    report.awalBulanLaluWni.umur["7"] = 22;
    report.awalBulanLaluWni.umur["8"] = 21;
    report.awalBulanLaluWni.umur["9"] = 23;
    report.awalBulanLaluWni.umur["10"] = 27;
    report.awalBulanLaluWni.umur["11"] = 27;
    report.awalBulanLaluWni.umur["12"] = 28;
    
    report.awalBulanLaluWni.agama.islam = { L: 70, P: 70 };
    report.awalBulanLaluWni.agama.kristen = { L: 5, P: 3 };

    // Class Details
    kelasKeys.forEach(k => {
      report.classDetails[k].ages["7"] = 15;
      report.classDetails[k].agama.islam = { L: 12, P: 12 };
    });
  }

  return report;
};

const createEmptySarprasReport = (schoolName: string): SarprasReport => {
  const level = getSchoolLevel(schoolName);
  
  if (level === 'PAUD') {
    const isWijayaKusuma = schoolName === 'TK WIJAYA KUSUMA';
    return {
      paud: {
        luasTanah: isWijayaKusuma ? 800 : 500,
        luasBangunan: isWijayaKusuma ? 168 : 120,
        jumlahRuangan: isWijayaKusuma ? 2 : 2,
        jenisRuang: {
          ruangBermainBelajar: isWijayaKusuma ? 2 : 2,
          ruangTidurIstirahat: 0,
          ruangTunggu: 0,
          kamarMandiWc: isWijayaKusuma ? 2 : 1,
          ruangSerbaGuna: 0,
          dapur: 0,
          kantor: isWijayaKusuma ? 1 : 1,
          gudang: isWijayaKusuma ? 1 : 0,
          lainnya: ''
        },
        perabotan: {
          rakMainan: isWijayaKusuma ? 1 : 1,
          lemari: isWijayaKusuma ? 2 : 1,
          lokerTempatBarangAnak: 0,
          papanTulis: isWijayaKusuma ? 1 : 1,
          papanTempel: 0,
          tikarKarpet: isWijayaKusuma ? 1 : 1,
          mejaKursiPendidik: isWijayaKusuma ? 2 : 1,
          mejaKursiAnak: isWijayaKusuma ? 20 : 15,
          rakSepatu: isWijayaKusuma ? 1 : 1,
          jamDindingTongSampahPlang: isWijayaKusuma ? 3 : 2
        },
        alatMainLuar: {
          ayunan: isWijayaKusuma ? 1 : 1,
          perosotan: isWijayaKusuma ? 1 : 1,
          jungkitan: isWijayaKusuma ? 1 : 0,
          mangkokPutar: isWijayaKusuma ? 1 : 0,
          balokUnit: isWijayaKusuma ? 2 : 1,
          bakPasir: 0,
          tanggaMajemuk: 0,
          titian: 0
        },
        alatMainDalam: {
          lego: 0,
          boneka: 0,
          alatMusik: 0,
          microplay: 0,
          buahBuahanImitasi: isWijayaKusuma ? 3 : 2,
          balokLainnya: isWijayaKusuma ? 3 : 2,
          puzzle: isWijayaKusuma ? 20 : 10,
          alatPertukangan: 0,
          merjanRonce: isWijayaKusuma ? 3 : 2,
          alatMemasakCelemek: 0,
          neracaTimbangan: 0
        }
      }
    };
  } else {
    // SD and SMP
    const roomsList = [
      'Kepala Sekolah', 'Perpustakaan', 'Keterampilan', 'Serba Guna / Aula', 'UKS', 
      'Praktek Kerja', 'TU', 'Guru', 'BK', 'Mushola', 'Gambar', 'Pameran', 'Multimedia', 
      'Diesel', 'Sanggar PKG', 'Sanggar MGMP', 'Radis Guru', 'Rumah Penjaga', 
      'Asrama siswa', 'Unit Produksi', 'WC / Toilet Guru', 'WC / Toilet Siswa', 
      'Bengkel', 'Gudang', 'Dapur', 'Lap. Upacara', 'Lain-lain'
    ];
    
    const rooms: { [roomName: string]: RoomCondition } = {};
    roomsList.forEach(r => {
      rooms[r] = { baik: 0, rusakRingan: 0, rusakBerat: 0 };
    });
    
    // Fill realistic values for SDN 2 PERUMPUNG RAYA
    const isSdn2 = schoolName === 'SDN 2 PERUMPUNG RAYA';
    const isSmpn1 = schoolName === 'SMPN 1 LALAN';
    
    if (isSdn2 || isSmpn1) {
      rooms['Kepala Sekolah'] = { baik: 1, rusakRingan: 0, rusakBerat: 0 };
      rooms['Perpustakaan'] = { baik: 0, rusakRingan: 0, rusakBerat: 1 };
      rooms['UKS'] = { baik: 0, rusakRingan: 0, rusakBerat: 1 };
      rooms['Praktek Kerja'] = { baik: 6, rusakRingan: 3, rusakBerat: 0 };
      rooms['Guru'] = { baik: 0, rusakRingan: 1, rusakBerat: 0 };
      rooms['Radis Guru'] = { baik: 0, rusakRingan: 3, rusakBerat: 0 };
      rooms['Rumah Penjaga'] = { baik: 0, rusakRingan: 0, rusakBerat: 1 };
      rooms['WC / Toilet Guru'] = { baik: 0, rusakRingan: 2, rusakBerat: 0 };
      rooms['WC / Toilet Siswa'] = { baik: 0, rusakRingan: 0, rusakBerat: 6 };
      rooms['Gudang'] = { baik: 0, rusakRingan: 0, rusakBerat: 1 };
      rooms['Dapur'] = { baik: 0, rusakRingan: 0, rusakBerat: 1 };
      rooms['Lap. Upacara'] = { baik: 0, rusakRingan: 1, rusakBerat: 0 };
    } else {
      rooms['Kepala Sekolah'] = { baik: 1, rusakRingan: 0, rusakBerat: 0 };
      rooms['Guru'] = { baik: 1, rusakRingan: 1, rusakBerat: 0 };
      rooms['WC / Toilet Guru'] = { baik: 1, rusakRingan: 1, rusakBerat: 0 };
      rooms['WC / Toilet Siswa'] = { baik: 3, rusakRingan: 2, rusakBerat: 1 };
    }
    
    return {
      sdSmp: {
        rooms,
        tanah: {
          statusTanah: 'Hak Milik',
          luasTanah: (isSdn2 || isSmpn1) ? 1 : 1200,
          luasBangunan: (isSdn2 || isSmpn1) ? 0 : 400,
          luasPekarangan: 0,
          luasKebunSekolah: 0
        }
      }
    };
  }
};

interface LaporanBulananProps {
  session: UserSession;
  reports: MonthlyReport[];
  onSubmitReport: (report: MonthlyReport) => void;
  teachers: SchoolTeacher[];
  staffs: SchoolStaff[];
  kepalaSekolahs: KepalaSekolah[];
  profiles: SchoolProfile[];
}

export default function LaporanBulanan({ 
  session, 
  reports, 
  onSubmitReport,
  teachers = [],
  staffs = [],
  kepalaSekolahs = [],
  profiles = []
}: LaporanBulananProps) {
  const isSchool = session.role === 'Sekolah';
  const isKorwil = session.role === 'Korwil' || session.role === 'Pengawas' || session.role === 'Admin Korwil';

  const [activeSubTab, setActiveSubTab] = useState<'view' | 'submit' | 'rekap'>(isSchool ? 'submit' : 'view');

  // Rekap states
  const [rekapLevelFilter, setRekapLevelFilter] = useState<SchoolLevel | 'All'>('All');
  const [rekapMonthFilter, setRekapMonthFilter] = useState<string>('Juli');
  const [rekapYearFilter, setRekapYearFilter] = useState<number>(2026);

  // View states
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<SchoolLevel | 'All'>('All');
  const [selectedMonthFilter, setSelectedMonthFilter] = useState<string>('All');
  const [selectedReport, setSelectedReport] = useState<MonthlyReport | null>(null);
  const [showPrintPreview, setShowPrintPreview] = useState<boolean>(false);
  const [printFormatType, setPrintFormatType] = useState<'format_1' | 'format_2' | 'format_3' | 'format_4'>('format_1');
  const [selectedFormatVariant, setSelectedFormatVariant] = useState<'2A' | '2B' | '2C'>('2A');

  // Submit states
  const [formMonth, setFormMonth] = useState('Juli');
  const [formYear, setFormYear] = useState(2026);
  const [formStudentM, setFormStudentM] = useState(0);
  const [formStudentF, setFormStudentF] = useState(0);
  const [formFacility, setFormFacility] = useState<'Baik' | 'Cukup' | 'Kurang'>('Baik');
  const [formOperational, setFormOperational] = useState('');
  const [formConstraints, setFormConstraints] = useState('');
  const [formAction, setFormAction] = useState('');

  // activeFormStep is 'pendidik' | 'siswa' | 'sarpras' | 'operasional' to divide the submit form cleanly
  const [activeFormStep, setActiveFormStep] = useState<'pendidik' | 'siswa' | 'sarpras' | 'operasional'>('pendidik');
  const [siswaSubSection, setSiswaSubSection] = useState<'jenjang_mutasi' | 'umur_mutasi' | 'agama_mutasi' | 'absen_siswa' | 'detail_kelas'>('jenjang_mutasi');
  const [selectedClassDetailTab, setSelectedClassDetailTab] = useState<string>('I');
  const [studentStatusReport, setStudentStatusReport] = useState<StudentStatusReport | null>(null);
  const [formSarprasReport, setFormSarprasReport] = useState<SarprasReport | null>(null);

  // Sync print format variant to selected report school level
  useEffect(() => {
    if (selectedReport) {
      if (selectedReport.level === 'PAUD') {
        setSelectedFormatVariant('2B');
      } else if (selectedReport.level === 'SMP') {
        setSelectedFormatVariant('2C');
      } else {
        setSelectedFormatVariant('2A');
      }
    }
  }, [selectedReport]);

  // Sync selectedClassDetailTab to schoolLevel
  useEffect(() => {
    const level = session.schoolLevel || 'SD';
    const keys = getKelasKeysForLevel(level);
    if (!keys.includes(selectedClassDetailTab)) {
      setSelectedClassDetailTab(keys[0]);
    }
  }, [session.schoolLevel]);

  // Initialize student status report when school session changes
  useEffect(() => {
    if (session.schoolName) {
      const initialReport = createEmptyStudentStatusReport(session.schoolName);
      setStudentStatusReport(initialReport);
      
      const initialSarpras = createEmptySarprasReport(session.schoolName);
      setFormSarprasReport(initialSarpras);
      
      // Auto-populate formStudentM and formStudentF on mount/school change based on initial student status report
      let totalM = 0;
      let totalP = 0;
      const level = session.schoolLevel || 'SD';
      const keys = getKelasKeysForLevel(level);
      keys.forEach(k => {
        totalM += (initialReport.awalBulanLaluWni.jenjang[k]?.L || 0) + (initialReport.awalBulanLaluWna.jenjang[k]?.L || 0);
        totalP += (initialReport.awalBulanLaluWni.jenjang[k]?.P || 0) + (initialReport.awalBulanLaluWna.jenjang[k]?.P || 0);
      });
      setFormStudentM(totalM);
      setFormStudentF(totalP);
    }
  }, [session.schoolName, session.schoolLevel]);

  // Local Teacher Monthly Reports State
  const [tempTeacherReports, setTempTeacherReports] = useState<MonthlyTeacherReport[]>([]);
  
  // Profile editor within the report builder
  const [editingTeacher, setEditingTeacher] = useState<MonthlyTeacherReport | null>(null);

  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  // Fallback actual mock data matching the user's uploaded image (TK WIJAYA KUSUMA / SDN 1 GALIH SARI style)
  const getFallbackTeacherReports = (schoolName: string): MonthlyTeacherReport[] => {
    if (schoolName === 'SDN 2 PERUMPUNG RAYA') {
      return [
        {
          id: 'KS_FALLBACK_' + schoolName,
          name: 'SRIYANTA',
          nip: '19670609 199104 1 001',
          gender: 'L',
          birthPlaceDate: 'Boyolali, 09 Juni 1967',
          agama: 'Islam',
          pangkatGolongan: 'Pembina - IV/b',
          tmt: '1991-04-01',
          masaKerjaTahun: 35,
          masaKerjaBulan: 3,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Kepala Sekolah',
          jenisPegawai: 'PNS',
          jjmMinggu: 6,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR1_FALLBACK_' + schoolName,
          name: 'PARDI',
          nip: '19650511 198804 1 001',
          gender: 'L',
          birthPlaceDate: 'Karang Manis, 11 Mei 1965',
          agama: 'Islam',
          pangkatGolongan: 'Pembina - IV/a',
          tmt: '1988-04-01',
          masaKerjaTahun: 38,
          masaKerjaBulan: 3,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Kelas',
          jenisPegawai: 'PNS',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR2_FALLBACK_' + schoolName,
          name: 'DEWANTO',
          nip: '19681231 199104 1 001',
          gender: 'L',
          birthPlaceDate: 'Jakarta, 31 Desember 1968',
          agama: 'Islam',
          pangkatGolongan: 'Penata Tingkat I - III/d',
          tmt: '1991-04-01',
          masaKerjaTahun: 35,
          masaKerjaBulan: 3,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Kelas',
          jenisPegawai: 'PNS',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR3_FALLBACK_' + schoolName,
          name: 'ASMA',
          nip: '19681229 199211 2 002',
          gender: 'P',
          birthPlaceDate: 'Musi Banyuasin, 29 Desember 1968',
          agama: 'Islam',
          pangkatGolongan: 'Pembina - IV/a',
          tmt: '1992-11-01',
          masaKerjaTahun: 34,
          masaKerjaBulan: 3,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Kelas',
          jenisPegawai: 'PNS',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR4_FALLBACK_' + schoolName,
          name: 'KUSMEINA PUJI RAHAYU',
          nip: 'NUPTK. 2843767668300032',
          gender: 'P',
          birthPlaceDate: 'Perumpung Raya, 11 Mei 1989',
          agama: 'Islam',
          pangkatGolongan: '-',
          tmt: '2009-07-01',
          masaKerjaTahun: 17,
          masaKerjaBulan: 3,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Mapel',
          jenisPegawai: 'GTT',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR5_FALLBACK_' + schoolName,
          name: 'INDAH BUDIARTI',
          nip: '19830323 202221 2 032',
          gender: 'P',
          birthPlaceDate: 'Bajubang, Jambi, 23 Maret 1983',
          agama: 'Islam',
          pangkatGolongan: 'Penata Muda - IX',
          tmt: '2022-10-01',
          masaKerjaTahun: 18,
          masaKerjaBulan: 0,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Kelas',
          jenisPegawai: 'PPPK',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR6_FALLBACK_' + schoolName,
          name: 'KASMINI',
          nip: 'NUPTK. 7547767668210023',
          gender: 'P',
          birthPlaceDate: 'Tirta Mulya, 15 Desember 1989',
          agama: 'Islam',
          pangkatGolongan: '-',
          tmt: '2009-07-01',
          masaKerjaTahun: 17,
          masaKerjaBulan: 0,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Mapel',
          jenisPegawai: 'GTT',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR7_FALLBACK_' + schoolName,
          name: 'MUHYIDIN',
          nip: '19850501 202221 1 011',
          gender: 'L',
          birthPlaceDate: 'Cilacap, 01 Mei 1985',
          agama: 'Islam',
          pangkatGolongan: 'Penata Muda - IX',
          tmt: '2022-10-01',
          masaKerjaTahun: 21,
          masaKerjaBulan: 0,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Kelas',
          jenisPegawai: 'PPPK',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'TR8_FALLBACK_' + schoolName,
          name: 'SAIFUL AMIN',
          nip: '19840610 202221 1 017',
          gender: 'L',
          birthPlaceDate: 'Lampung Tengah, 10 Juni 1984',
          agama: 'Islam',
          pangkatGolongan: 'Penata Muda - IX',
          tmt: '2022-10-01',
          masaKerjaTahun: 21,
          masaKerjaBulan: 0,
          pendidikanTerakhir: 'S1 PGSD',
          jabatan: 'Guru Kelas',
          jenisPegawai: 'PPPK',
          jjmMinggu: 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'ST1_FALLBACK_' + schoolName,
          name: 'AGUS WARSONO',
          nip: 'NUPTK. 2148774675130123',
          gender: 'L',
          birthPlaceDate: 'Musi Banyuasin, 16 Agustus 1996',
          agama: 'Islam',
          pangkatGolongan: '-',
          tmt: '2019-01-01',
          masaKerjaTahun: 7,
          masaKerjaBulan: 11,
          pendidikanTerakhir: 'SMA',
          jabatan: 'Penjaga Sekolah',
          jenisPegawai: 'PTT',
          jjmMinggu: 0,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        },
        {
          id: 'ST2_FALLBACK_' + schoolName,
          name: 'SYARIFUDIN',
          nip: 'NUPTK. 4434768669130223',
          gender: 'L',
          birthPlaceDate: 'Sukaraja, 02 November 1990',
          agama: 'Islam',
          pangkatGolongan: '-',
          tmt: '2021-03-01',
          masaKerjaTahun: 5,
          masaKerjaBulan: 4,
          pendidikanTerakhir: 'SMA',
          jabatan: 'Tenaga Administrasi/TU',
          jenisPegawai: 'PTT',
          jjmMinggu: 0,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        }
      ];
    }

    return [
      {
        id: 'KS_FALLBACK_' + schoolName,
        name: 'WINDRI WAHYUNIASIH',
        nip: 'NUPTK. 198302162022032001',
        gender: 'P',
        birthPlaceDate: 'Jetis, 16 Februari 1983',
        agama: 'Islam',
        pangkatGolongan: 'Penata Muda - IX',
        tmt: '2022-03-01',
        masaKerjaTahun: 11,
        masaKerjaBulan: 6,
        pendidikanTerakhir: 'S1 PAUD',
        jabatan: 'Kepala Sekolah',
        jenisPegawai: 'GTT',
        jjmMinggu: 6,
        absensi: { s: 0, i: 0, a: 0 },
        keterangan: '-'
      },
      {
        id: 'TR1_FALLBACK_' + schoolName,
        name: 'SITI AMINAH, S.Kom.I',
        nip: 'NUPTK. 198708112023052002',
        gender: 'P',
        birthPlaceDate: 'Lampung Tengah, 11 Agustus 1987',
        agama: 'Islam',
        pangkatGolongan: '-',
        tmt: '-',
        masaKerjaTahun: 8,
        masaKerjaBulan: 6,
        pendidikanTerakhir: 'S1 Kependidikan',
        jabatan: 'Guru Kelas',
        jenisPegawai: 'GTT',
        jjmMinggu: 24,
        absensi: { s: 0, i: 0, a: 0 },
        keterangan: '-'
      },
      {
        id: 'TR2_FALLBACK_' + schoolName,
        name: 'LISA TRI KARTIKA, S.Pd',
        nip: '-',
        gender: 'P',
        birthPlaceDate: 'Banjar Sari, 06 Maret 1990',
        agama: 'Islam',
        pangkatGolongan: '-',
        tmt: '-',
        masaKerjaTahun: 5,
        masaKerjaBulan: 0,
        pendidikanTerakhir: 'S1 PGSD',
        jabatan: 'Guru Kelas',
        jenisPegawai: 'GTT',
        jjmMinggu: 24,
        absensi: { s: 0, i: 0, a: 0 },
        keterangan: '-'
      },
      {
        id: 'ST1_FALLBACK_' + schoolName,
        name: 'JAKA SATRIA, S.E',
        nip: '-',
        gender: 'L',
        birthPlaceDate: 'Lalan, 03 Januari 1990',
        agama: 'Islam',
        pangkatGolongan: '-',
        tmt: '-',
        masaKerjaTahun: 1,
        masaKerjaBulan: 0,
        pendidikanTerakhir: 'SMA',
        jabatan: 'Operator Sekolah',
        jenisPegawai: 'PTT',
        jjmMinggu: 0,
        absensi: { s: 0, i: 0, a: 0 },
        keterangan: '-'
      }
    ];
  };

  // Populate teachers & staffs roster into report draft
  useEffect(() => {
    if (isSchool && session.schoolName && activeSubTab === 'submit') {
      const currentKepala = kepalaSekolahs.find(k => k.schoolName === session.schoolName);
      const currentTeachers = teachers.filter(t => t.schoolName === session.schoolName);
      const currentStaffs = staffs.filter(s => s.schoolName === session.schoolName);

      const list: MonthlyTeacherReport[] = [];

      // 1. Add Kepala Sekolah
      if (currentKepala && currentKepala.name !== 'Belum Ditentukan') {
        list.push({
          id: 'KS_' + session.schoolName,
          name: currentKepala.name.toUpperCase(),
          nip: currentKepala.nip || '-',
          gender: 'L', // default, can be edited
          birthPlaceDate: currentKepala.birthPlaceDate || 'Lalan, 1 Januari 1980',
          agama: 'Islam',
          pangkatGolongan: currentKepala.pangkatGolongan || '-',
          tmt: currentKepala.skTanggal || '-',
          masaKerjaTahun: 10,
          masaKerjaBulan: 0,
          pendidikanTerakhir: 'S1',
          jabatan: 'Kepala Sekolah',
          jenisPegawai: currentKepala.nip && currentKepala.nip !== '-' ? 'PNS' : 'GTT',
          jjmMinggu: 6,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: '-'
        });
      }

      // 2. Add registered teachers
      currentTeachers.forEach(t => {
        list.push({
          id: t.id,
          name: t.name.toUpperCase(),
          nip: t.nip || '-',
          gender: t.gender || 'L',
          birthPlaceDate: t.birthPlaceDate || 'Lalan, 1 Juli 1990',
          agama: t.agama || 'Islam',
          pangkatGolongan: t.pangkatGolongan || '-',
          tmt: t.tmt || '-',
          masaKerjaTahun: t.masaKerjaTahun || 0,
          masaKerjaBulan: t.masaKerjaBulan || 0,
          pendidikanTerakhir: t.pendidikanTerakhir || 'S1',
          jabatan: t.jabatan || 'Guru Kelas',
          jenisPegawai: t.jenisPegawai === 'PNS' ? 'PNS' : t.jenisPegawai === 'PPPK' ? 'PPPK' : 'GTT',
          jjmMinggu: t.jjmMinggu || 24,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: t.keterangan || '-'
        });
      });

      // 3. Add registered staff
      currentStaffs.forEach(s => {
        list.push({
          id: s.id,
          name: s.name.toUpperCase(),
          nip: s.nip || '-',
          gender: s.gender || 'L',
          birthPlaceDate: s.birthPlaceDate || 'Lalan, 1 Januari 1992',
          agama: s.agama || 'Islam',
          pangkatGolongan: s.pangkatGolongan || '-',
          tmt: s.tmt || '-',
          masaKerjaTahun: s.masaKerjaTahun || 0,
          masaKerjaBulan: s.masaKerjaBulan || 0,
          pendidikanTerakhir: s.pendidikanTerakhir || 'SMA',
          jabatan: s.jabatan || 'Operator Sekolah',
          jenisPegawai: s.jenisPegawai === 'PNS' ? 'PNS' : 'PTT',
          jjmMinggu: s.jjmMinggu || 0,
          absensi: { s: 0, i: 0, a: 0 },
          keterangan: s.keterangan || '-'
        });
      });

      // If no teachers or staff are registered yet in this session, prefill with image-based mock teachers
      if (list.length === 0) {
        setTempTeacherReports(getFallbackTeacherReports(session.schoolName));
      } else {
        setTempTeacherReports(list);
      }
    }
  }, [session.schoolName, activeSubTab, kepalaSekolahs, teachers, staffs, isSchool]);

  // Handle inline updates of absences and teaching hours (JJM)
  const handleUpdateInline = (id: string, field: 's' | 'i' | 'a' | 'jjmMinggu', value: number) => {
    setTempTeacherReports(prev => prev.map(t => {
      if (t.id === id) {
        if (field === 'jjmMinggu') {
          return { ...t, jjmMinggu: Math.max(0, value) };
        } else {
          return {
            ...t,
            absensi: {
              ...t.absensi,
              [field]: Math.max(0, value)
            }
          };
        }
      }
      return t;
    }));
  };

  // Open profile editor
  const handleOpenEditProfile = (tr: MonthlyTeacherReport) => {
    setEditingTeacher({ ...tr });
  };

  // Save profile edits back to list
  const handleSaveProfileEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTeacher) return;

    setTempTeacherReports(prev => prev.map(t => t.id === editingTeacher.id ? editingTeacher : t));
    setEditingTeacher(null);
  };

  // Calculate dynamics
  const totalTeachers = tempTeacherReports.length;
  const totalAbsences = tempTeacherReports.reduce((sum, t) => sum + t.absensi.s + t.absensi.i + t.absensi.a, 0);
  const totalExpectedDays = totalTeachers * 25; // 25 school days
  const attendancePercentage = totalTeachers > 0 
    ? Math.max(0, Math.min(100, Math.round(((totalExpectedDays - totalAbsences) / totalExpectedDays) * 100)))
    : 100;

  // Real-time Keadaan Siswa mutators
  const updateStudentField = (
    path: 'awalBulanLaluWni' | 'awalBulanLaluWna' | 'keluarBulanIniWni' | 'keluarBulanIniWna' | 'masukBulanIniWni' | 'masukBulanIniWna',
    section: 'jenjang' | 'umur' | 'agama',
    key: string,
    gender: 'L' | 'P' | null,
    val: number
  ) => {
    if (!studentStatusReport) return;
    setStudentStatusReport(prev => {
      if (!prev) return null;
      const copy = JSON.parse(JSON.stringify(prev)) as StudentStatusReport;
      const row = copy[path];
      if (section === 'jenjang') {
        if (gender) {
          row.jenjang[key] = row.jenjang[key] || { L: 0, P: 0 };
          row.jenjang[key][gender] = val;
        }
      } else if (section === 'umur') {
        row.umur[key] = val;
      } else if (section === 'agama') {
        if (gender) {
          const religionObj = row.agama as any;
          religionObj[key] = religionObj[key] || { L: 0, P: 0 };
          religionObj[key][gender] = val;
        }
      }
      
      // Auto-sync totals with the outer form
      let totalM = 0;
      let totalP = 0;
      const level = session.schoolLevel || 'SD';
      const keys = getKelasKeysForLevel(level);
      keys.forEach(k => {
        const awalM = (copy.awalBulanLaluWni.jenjang[k]?.L || 0) + (copy.awalBulanLaluWna.jenjang[k]?.L || 0);
        const awalP = (copy.awalBulanLaluWni.jenjang[k]?.P || 0) + (copy.awalBulanLaluWna.jenjang[k]?.P || 0);
        const keluarM = (copy.keluarBulanIniWni.jenjang[k]?.L || 0) + (copy.keluarBulanIniWna.jenjang[k]?.L || 0);
        const keluarP = (copy.keluarBulanIniWni.jenjang[k]?.P || 0) + (copy.keluarBulanIniWna.jenjang[k]?.P || 0);
        const masukM = (copy.masukBulanIniWni.jenjang[k]?.L || 0) + (copy.masukBulanIniWna.jenjang[k]?.L || 0);
        const masukP = (copy.masukBulanIniWni.jenjang[k]?.P || 0) + (copy.masukBulanIniWna.jenjang[k]?.P || 0);

        totalM += Math.max(0, awalM - keluarM + masukM);
        totalP += Math.max(0, awalP - keluarP + masukP);
      });
      setFormStudentM(totalM);
      setFormStudentF(totalP);

      return copy;
    });
  };

  const updateStudentAbsence = (type: 'sakit' | 'izin' | 'alfa', kelas: string, val: number) => {
    if (!studentStatusReport) return;
    setStudentStatusReport(prev => {
      if (!prev) return null;
      const copy = JSON.parse(JSON.stringify(prev)) as StudentStatusReport;
      copy.ketidakhadiran[type][kelas] = val;
      return copy;
    });
  };

  const updateClassDetailField = (
    kelas: string,
    section: 'ages' | 'agama',
    key: string,
    gender: 'L' | 'P' | null,
    val: number
  ) => {
    if (!studentStatusReport) return;
    setStudentStatusReport(prev => {
      if (!prev) return null;
      const copy = JSON.parse(JSON.stringify(prev)) as StudentStatusReport;
      const classDet = copy.classDetails[kelas];
      if (section === 'ages') {
        classDet.ages[key] = val;
      } else if (section === 'agama') {
        if (gender) {
          const religionObj = classDet.agama as any;
          religionObj[key] = religionObj[key] || { L: 0, P: 0 };
          religionObj[key][gender] = val;
        }
      }
      return copy;
    });
  };

  const updateFormSarprasPaudField = (section: 'jenisRuang' | 'perabotan' | 'alatMainLuar' | 'alatMainDalam' | 'tanah_umum', key: string, val: any) => {
    setFormSarprasReport(prev => {
      if (!prev || !prev.paud) return prev;
      const copy = JSON.parse(JSON.stringify(prev)) as SarprasReport;
      if (section === 'tanah_umum') {
        (copy.paud as any)[key] = val;
      } else {
        (copy.paud as any)[section][key] = val;
      }
      return copy;
    });
  };

  const updateFormSarprasSdSmpRoom = (roomName: string, field: 'baik' | 'rusakRingan' | 'rusakBerat', val: number) => {
    setFormSarprasReport(prev => {
      if (!prev || !prev.sdSmp) return prev;
      const copy = JSON.parse(JSON.stringify(prev)) as SarprasReport;
      copy.sdSmp.rooms[roomName][field] = val;
      return copy;
    });
  };

  const updateFormSarprasSdSmpTanah = (field: string, val: any) => {
    setFormSarprasReport(prev => {
      if (!prev || !prev.sdSmp) return prev;
      const copy = JSON.parse(JSON.stringify(prev)) as SarprasReport;
      (copy.sdSmp.tanah as any)[field] = val;
      return copy;
    });
  };

  // Handle Submit Form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!session.schoolName || !session.schoolLevel) return;

    const payload: MonthlyReport = {
      id: 'R' + Date.now(),
      schoolName: session.schoolName,
      level: session.schoolLevel,
      month: formMonth,
      year: formYear,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      submittedBy: session.role === 'Sekolah' ? 'Operator ' + session.schoolName : 'Bapak SIGIT NUGROHO, SPd.SD., M.Si',
      studentCountMale: formStudentM,
      studentCountFemale: formStudentF,
      teacherCount: totalTeachers,
      teacherAttendanceRecap: attendancePercentage,
      facilityStatus: formFacility,
      operationalStatus: formOperational || 'Proses belajar mengajar berjalan kondusif.',
      constraints: formConstraints || 'Tidak ada hambatan berarti.',
      actionRequired: formAction || 'Tidak ada tindakan darurat.',
      teacherReports: tempTeacherReports,
      studentStatusReport: studentStatusReport || undefined,
      sarprasReport: formSarprasReport || undefined
    };

    onSubmitReport(payload);
    alert(`Laporan Bulanan ${session.schoolName} untuk bulan ${formMonth} ${formYear} berhasil dikirim ke Korwil Lalan!`);
    
    // Clear & move to list view
    setFormOperational('');
    setFormConstraints('');
    setFormAction('');
    
    // Reset to empty report for next inputs
    setStudentStatusReport(createEmptyStudentStatusReport(session.schoolName));
    setFormSarprasReport(createEmptySarprasReport(session.schoolName));
    setActiveFormStep('pendidik');
    
    // Recalculate totals for display
    setFormStudentM(0);
    setFormStudentF(0);
    setActiveSubTab('view');
  };

  // Filter reports
  const filteredReports = reports.filter(r => {
    const levelMatch = selectedLevelFilter === 'All' || r.level === selectedLevelFilter;
    const monthMatch = selectedMonthFilter === 'All' || r.month === selectedMonthFilter;
    return levelMatch && monthMatch;
  });

  // Calculate stats for Format 1 dynamic printable box
  const getSummaryStats = (list: MonthlyTeacherReport[]) => {
    // a. Tetap counts (PNS, CPNS, PPPK)
    const tetapList = list.filter(t => ['PNS', 'CPNS', 'PPPK'].includes(t.jenisPegawai.toUpperCase()));
    
    // b. Honorer counts (GTT, PTT, HONOR, etc.)
    const honorList = list.filter(t => !['PNS', 'CPNS', 'PPPK'].includes(t.jenisPegawai.toUpperCase()));

    // Grades/Ranks breakdown for Tetap
    const ranks = [
      'II/a', 'II/b', 'II/c', 'II/d',
      'III/a', 'III/b', 'III/c', 'III/d',
      'IV/a', 'IV/b', 'IV/c', 'IV/d', 'IV/e',
      'IX', 'X', 'XI'
    ];
    const rankCounts: Record<string, number> = {};
    ranks.forEach(r => { rankCounts[r] = 0; });
    
    tetapList.forEach(t => {
      const match = ranks.find(r => t.pangkatGolongan.toUpperCase().includes(r.toUpperCase()));
      if (match) {
        rankCounts[match]++;
      } else {
        // Fallback for custom or blank ranks if they are tetap
        if (t.pangkatGolongan.toUpperCase().includes('IX')) rankCounts['IX']++;
        else if (t.pangkatGolongan.toUpperCase().includes('X')) rankCounts['X']++;
        else if (t.pangkatGolongan.toUpperCase().includes('XI')) rankCounts['XI']++;
      }
    });

    // Education levels breakdown for Honorer by Gender L / P
    const educations = ['SMP/Sed.', 'SMA/Sed.', 'D1', 'D2', 'D3', 'S1', 'S2', 'S3'];
    const eduCounts: Record<string, { L: number; P: number }> = {};
    educations.forEach(e => { eduCounts[e] = { L: 0, P: 0 }; });

    honorList.forEach(t => {
      let eduKey = 'S1'; // Default fallback for teachers
      const rawPend = t.pendidikanTerakhir.toUpperCase();
      
      if (rawPend.includes('S3')) eduKey = 'S3';
      else if (rawPend.includes('S2')) eduKey = 'S2';
      else if (rawPend.includes('S1')) eduKey = 'S1';
      else if (rawPend.includes('D3')) eduKey = 'D3';
      else if (rawPend.includes('D2')) eduKey = 'D2';
      else if (rawPend.includes('D1')) eduKey = 'D1';
      else if (rawPend.includes('SMP') || rawPend.includes('MTS')) eduKey = 'SMP/Sed.';
      else if (rawPend.includes('SMA') || rawPend.includes('SMK') || rawPend.includes('MAN') || rawPend.includes('SLTA') || rawPend.includes('SPG')) eduKey = 'SMA/Sed.';

      if (eduCounts[eduKey]) {
        if (t.gender === 'L') eduCounts[eduKey].L++;
        else eduCounts[eduKey].P++;
      }
    });

    return {
      tetapCount: tetapList.length,
      honorCount: honorList.length,
      rankCounts,
      eduCounts,
      totalCount: list.length
    };
  };

  const activeTeacherReports = selectedReport ? (selectedReport.teacherReports && selectedReport.teacherReports.length > 0 ? selectedReport.teacherReports : getFallbackTeacherReports(selectedReport.schoolName)) : [];
  const summary = getSummaryStats(activeTeacherReports);

  // Print function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="monthly-report-view">
      {/* Styles for printing A4 Landscape exactly like the original orange form */}
      <style>{`
        @media print {
          /* Hide non-printable global elements */
          #app-sidebar,
          #app-footer,
          footer,
          aside,
          .no-print,
          .lg\:hidden,
          #toggle-mobile-sidebar {
            display: none !important;
            height: 0 !important;
            overflow: hidden !important;
          }

          /* Reset layouts for print readability */
          html, body, #root, #app-container, #main-content, #monthly-report-view {
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            height: auto !important;
            min-height: auto !important;
            display: block !important;
            float: none !important;
            position: relative !important;
            overflow: visible !important;
            box-shadow: none !important;
            border: none !important;
          }

          /* Hide other sibling components inside container to avoid blank pages */
          #app-container > :not(.flex-1) {
            display: none !important;
          }

          #main-content > :not(#monthly-report-view) {
            display: none !important;
          }

          #monthly-report-view > :not(#print-area-wrapper):not(#rekap-print-area) {
            display: none !important;
          }

          /* Position and scale print areas */
          #rekap-print-area {
            display: block !important;
            position: relative !important;
            background: white !important;
            color: black !important;
            padding: 10px !important;
            margin: 0 !important;
            width: 100% !important;
            height: auto !important;
            min-height: auto !important;
            overflow: visible !important;
            box-shadow: none !important;
          }

          #rekap-print-area * {
            color: black !important;
            text-shadow: none !important;
          }

          /* Position and scale print-area-wrapper */
          #print-area-wrapper {
            display: block !important;
            position: relative !important;
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            height: auto !important;
            min-height: auto !important;
            overflow: visible !important;
            z-index: auto !important;
            box-shadow: none !important;
          }

          /* Format the print sheet exact to landscape paper dimensions */
          #print-sheet {
            background-color: #ffecd2 !important; /* Perfect peach tone matching the image */
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            border: 2px solid #000 !important;
            padding: 15px !important;
            margin: 0 auto !important;
            width: 100% !important;
            max-width: 297mm !important; /* A4 landscape width */
            height: auto !important;
            box-shadow: none !important;
            border-radius: 0 !important;
          }

          /* Ensure high contrast dark text */
          #print-sheet * {
            color: black !important;
            text-shadow: none !important;
          }

          @page {
            size: landscape;
            margin: 0.8cm;
          }
        }
      `}</style>

      {/* Tab Switcher */}
      <div className="flex border-b border-slate-200 no-print overflow-x-auto whitespace-nowrap">
        {(isKorwil || session.role === 'Guest') && (
          <button
            onClick={() => setActiveSubTab('view')}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeSubTab === 'view'
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Daftar Laporan Bulanan Sekolah
          </button>
        )}
        {isSchool && (
          <>
            <button
              onClick={() => setActiveSubTab('submit')}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
                activeSubTab === 'submit'
                  ? 'border-indigo-600 text-indigo-600 font-extrabold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Buat & Kirim Laporan Bulanan
            </button>
            <button
              onClick={() => setActiveSubTab('view')}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
                activeSubTab === 'view'
                  ? 'border-indigo-600 text-indigo-600 font-extrabold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Riwayat Pengiriman Laporan
            </button>
          </>
        )}
        <button
          onClick={() => setActiveSubTab('rekap')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeSubTab === 'rekap'
              ? 'border-indigo-600 text-indigo-600 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Rekap Laporan Bulanan
        </button>
      </div>

      {/* SUB-TAB 1: VIEW/REPORTS HISTORY LIST */}
      {activeSubTab === 'view' && (
        <div className="space-y-4 no-print animate-fade-in">
          {/* Filtering controls */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <ClipboardList className="w-5 h-5 text-indigo-900" />
              <div>
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">Pusat Data Laporan Bulanan</h4>
                <p className="text-[10px] font-medium text-slate-500">Kumpulan laporan terintegrasi dari seluruh operator sekolah</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div>
                <select
                  value={selectedLevelFilter}
                  onChange={(e) => setSelectedLevelFilter(e.target.value as SchoolLevel | 'All')}
                  className="bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 px-3 py-2 focus:outline-none focus:border-indigo-500 shadow-sm"
                >
                  <option value="All">Semua Jenjang</option>
                  <option value="PAUD">PAUD (KB/TK)</option>
                  <option value="SD">SD (Sekolah Dasar)</option>
                  <option value="SMP">SMP (Mengah Pertama)</option>
                </select>
              </div>

              <div>
                <select
                  value={selectedMonthFilter}
                  onChange={(e) => setSelectedMonthFilter(e.target.value)}
                  className="bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 px-3 py-2 focus:outline-none focus:border-indigo-500 shadow-sm"
                >
                  <option value="All">Semua Bulan</option>
                  {months.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Grid of reports */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => (
                <div 
                  key={report.id}
                  className="bg-white border border-slate-200 hover:border-indigo-300 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  id={`report-card-${report.id}`}
                >
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                        report.level === 'SD' 
                          ? 'bg-red-100 text-red-700' 
                          : report.level === 'SMP' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-green-100 text-green-700'
                      }`}>
                        {report.level} - {report.schoolName}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 font-mono flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        {report.month} {report.year}
                      </span>
                    </div>

                    <div className="border-t border-slate-100 pt-2.5 grid grid-cols-3 gap-2 text-center">
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <span className="text-[9px] font-bold text-slate-400 block uppercase">Murid L</span>
                        <span className="text-xs font-black text-slate-700 font-mono">{report.studentCountMale}</span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <span className="text-[9px] font-bold text-slate-400 block uppercase">Murid P</span>
                        <span className="text-xs font-black text-slate-700 font-mono">{report.studentCountFemale}</span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <span className="text-[9px] font-bold text-slate-400 block uppercase">Total Guru</span>
                        <span className="text-xs font-black text-slate-700 font-mono">{report.teacherCount}</span>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-slate-600">
                      <div className="flex justify-between">
                        <span className="font-bold text-slate-400">Kehadiran Guru:</span>
                        <span className="font-mono font-bold text-indigo-600">{report.teacherAttendanceRecap}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold text-slate-400">Sarpras Sekolah:</span>
                        <span className={`font-bold ${
                          report.facilityStatus === 'Baik' 
                            ? 'text-green-600' 
                            : report.facilityStatus === 'Cukup' 
                              ? 'text-amber-500' 
                              : 'text-red-500'
                        }`}>{report.facilityStatus}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 border-t border-slate-100 p-3 flex items-center justify-between">
                    <span className="text-[9px] text-slate-400 font-medium truncate">Dikirim: {report.submittedAt}</span>
                    <button
                      onClick={() => setSelectedReport(report)}
                      className="bg-indigo-900 hover:bg-indigo-950 text-white text-[10px] font-extrabold uppercase px-3 py-1.5 rounded-lg flex items-center space-x-1 transition-colors shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Buka Laporan</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-slate-50 border border-slate-200 border-dashed rounded-2xl py-12 text-center text-slate-400">
                <FileText className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                <p className="text-xs font-bold">Belum ada Laporan Bulanan yang dikirimkan pada filter terpilih.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* REKAP TAB CODE */}
      {(() => {
        if (activeSubTab !== 'rekap') return null;

        const rekapFilteredReports = reports.filter(r => {
          const matchLevel = rekapLevelFilter === 'All' || r.level === rekapLevelFilter;
          const matchMonth = rekapMonthFilter === 'All' || r.month === rekapMonthFilter;
          const matchYear = rekapYearFilter === 0 || r.year === rekapYearFilter;
          return matchLevel && matchMonth && matchYear;
        });

        let rekapTeachersTotal = 0;
        let rekapTeachersPNS = 0;
        let rekapTeachersPPPK = 0;
        let rekapTeachersHonor = 0;
        let rekapTeachersL = 0;
        let rekapTeachersP = 0;
        let rekapTeachersSakit = 0;
        let rekapTeachersIzin = 0;
        let rekapTeachersAlpa = 0;

        let rekapKepalaSekolahCount = 0;
        let rekapKepalaSekolahL = 0;
        let rekapKepalaSekolahP = 0;

        let rekapGuruCount = 0;
        let rekapGuruL = 0;
        let rekapGuruP = 0;

        let rekapStaffCount = 0;
        let rekapStaffL = 0;
        let rekapStaffP = 0;

        rekapFilteredReports.forEach(r => {
          const list = r.teacherReports && r.teacherReports.length > 0 ? r.teacherReports : getFallbackTeacherReports(r.schoolName);
          list.forEach(t => {
            rekapTeachersTotal++;
            
            const gender = t.gender === 'L' ? 'L' : 'P';
            if (gender === 'L') rekapTeachersL++;
            else rekapTeachersP++;

            const type = (t.jenisPegawai || '').toUpperCase();
            if (type.includes('PNS') || type.includes('CPNS')) {
              rekapTeachersPNS++;
            } else if (type.includes('PPPK')) {
              rekapTeachersPPPK++;
            } else {
              rekapTeachersHonor++;
            }

            const jabLower = (t.jabatan || '').toLowerCase();
            const isKepala = jabLower.includes('kepala') || jabLower.includes('kepsek') || jabLower === 'ks';
            const isStaff = jabLower.includes('operator') || 
                            jabLower.includes('administrasi') || 
                            jabLower.includes('penjaga') || 
                            jabLower.includes('tu') || 
                            jabLower.includes('perpustakaan') || 
                            jabLower.includes('laboratorium') || 
                            jabLower.includes('staff') || 
                            jabLower.includes('pegawai') || 
                            jabLower.includes('tenaga kependidikan') || 
                            jabLower.includes('ptt') || 
                            jabLower.includes('kebersihan') || 
                            jabLower.includes('pesuruh');

            if (isKepala) {
              rekapKepalaSekolahCount++;
              if (gender === 'L') rekapKepalaSekolahL++;
              else rekapKepalaSekolahP++;
            } else if (isStaff) {
              rekapStaffCount++;
              if (gender === 'L') rekapStaffL++;
              else rekapStaffP++;
            } else {
              rekapGuruCount++;
              if (gender === 'L') rekapGuruL++;
              else rekapGuruP++;
            }

            if (t.absensi) {
              rekapTeachersSakit += (t.absensi.s || 0);
              rekapTeachersIzin += (t.absensi.i || 0);
              rekapTeachersAlpa += (t.absensi.a || 0);
            }
          });
        });

        // Student stats
        let rekapSiswaAwalL = 0;
        let rekapSiswaAwalP = 0;
        let rekapSiswaMasukL = 0;
        let rekapSiswaMasukP = 0;
        let rekapSiswaKeluarL = 0;
        let rekapSiswaKeluarP = 0;

        const sumRowDataLP = (rowData?: StudentRowData) => {
          let L = 0;
          let P = 0;
          if (!rowData || !rowData.jenjang) return { L, P };
          Object.values(rowData.jenjang).forEach(val => {
            L += val.L || 0;
            P += val.P || 0;
          });
          return { L, P };
        };

        const rekapAgeCounts: Record<string, number> = {
          "5": 0, "6": 0, "7": 0, "8": 0, "9": 0, "10": 0, "11": 0, "12": 0, "13": 0, ">13": 0
        };

        const rekapAgamaCounts: Record<string, { L: number; P: number }> = {
          islam: { L: 0, P: 0 },
          kristen: { L: 0, P: 0 },
          katholik: { L: 0, P: 0 },
          hindu: { L: 0, P: 0 },
          budha: { L: 0, P: 0 },
          lainnya: { L: 0, P: 0 }
        };

        let rekapSiswaSakit = 0;
        let rekapSiswaIzin = 0;
        let rekapSiswaAlpa = 0;

        rekapFilteredReports.forEach(r => {
          const ssr = r.studentStatusReport;
          if (!ssr) return;

          // Awal Bulan
          const awalWni = sumRowDataLP(ssr.awalBulanLaluWni);
          const awalWna = sumRowDataLP(ssr.awalBulanLaluWna);
          rekapSiswaAwalL += awalWni.L + awalWna.L;
          rekapSiswaAwalP += awalWni.P + awalWna.P;

          // Masuk
          const masukWni = sumRowDataLP(ssr.masukBulanIniWni);
          const masukWna = sumRowDataLP(ssr.masukBulanIniWna);
          rekapSiswaMasukL += masukWni.L + masukWna.L;
          rekapSiswaMasukP += masukWni.P + masukWna.P;

          // Keluar
          const keluarWni = sumRowDataLP(ssr.keluarBulanIniWni);
          const keluarWna = sumRowDataLP(ssr.keluarBulanIniWna);
          rekapSiswaKeluarL += keluarWni.L + keluarWna.L;
          rekapSiswaKeluarP += keluarWni.P + keluarWna.P;

          // Ages & Religion breakdown
          if (ssr.classDetails) {
            Object.values(ssr.classDetails).forEach((detail: StudentClassDetail) => {
              if (detail.ages) {
                Object.entries(detail.ages).forEach(([ageKey, count]) => {
                  if (rekapAgeCounts[ageKey] !== undefined) {
                    rekapAgeCounts[ageKey] += count || 0;
                  } else {
                    rekapAgeCounts[ageKey] = (rekapAgeCounts[ageKey] || 0) + (count || 0);
                  }
                });
              }
              if (detail.agama) {
                Object.entries(detail.agama).forEach(([relKey, counts]) => {
                  const normalizedKey = relKey.toLowerCase();
                  if (rekapAgamaCounts[normalizedKey]) {
                    rekapAgamaCounts[normalizedKey].L += counts.L || 0;
                    rekapAgamaCounts[normalizedKey].P += counts.P || 0;
                  }
                });
              }
            });
          }

          // Student absences
          if (ssr.ketidakhadiran) {
            if (ssr.ketidakhadiran.sakit) {
              Object.values(ssr.ketidakhadiran.sakit).forEach(val => { rekapSiswaSakit += val || 0; });
            }
            if (ssr.ketidakhadiran.izin) {
              Object.values(ssr.ketidakhadiran.izin).forEach(val => { rekapSiswaIzin += val || 0; });
            }
            if (ssr.ketidakhadiran.alfa) {
              Object.values(ssr.ketidakhadiran.alfa).forEach(val => { rekapSiswaAlpa += val || 0; });
            }
          }
        });

        const rekapSiswaAkhirL = rekapSiswaAwalL + rekapSiswaMasukL - rekapSiswaKeluarL;
        const rekapSiswaAkhirP = rekapSiswaAwalP + rekapSiswaMasukP - rekapSiswaKeluarP;
        const rekapSiswaAkhirTotal = rekapSiswaAkhirL + rekapSiswaAkhirP;

        const avgAttendance = rekapFilteredReports.length > 0 
          ? (rekapFilteredReports.reduce((sum, r) => sum + (r.teacherAttendanceRecap || 0), 0) / rekapFilteredReports.length).toFixed(1) 
          : '0';

        const totalRombel = rekapFilteredReports.reduce((sum, r) => sum + (r.studentStatusReport?.rombelCount || 0), 0);

        return (
          <div className="space-y-6 animate-fade-in pb-12" id="rekap-print-area">
            {/* Formal Print-Only Header */}
            <div className="hidden print:block text-center border-b-2 border-slate-900 pb-4 mb-6 uppercase text-black">
              <h2 className="text-xs font-black tracking-widest">KEMENTERIAN PENDIDIKAN, KEBUDAYAAN, RISET, DAN TEKNOLOGI</h2>
              <h1 className="text-sm font-black tracking-wider mt-1">REKAPITULASI LAPORAN BULANAN KECAMATAN LALAN</h1>
              <div className="text-[10px] font-bold mt-1.5 flex justify-center space-x-6 tracking-wide">
                <span>JENJANG: {rekapLevelFilter === 'All' ? 'SEMUA JENJANG (PAUD/SD/SMP)' : rekapLevelFilter}</span>
                <span>BULAN: {rekapMonthFilter.toUpperCase()}</span>
                <span>TAHUN: {rekapYearFilter}</span>
              </div>
            </div>

            {/* Header & Description */}
            <div className="bg-gradient-to-r from-indigo-950 to-slate-900 border-b-4 border-amber-500 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3.5">
                <div className="bg-amber-500 p-2.5 rounded-xl text-indigo-950">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-black uppercase tracking-wide">Rekap Laporan Bulanan Terintegrasi</h3>
                  <p className="text-[11px] text-indigo-200">Kumpulan statistik keadaan Guru, Pegawai, dan Siswa dari seluruh jenjang PAUD/SD/SMP di Kecamatan Lalan</p>
                </div>
              </div>
              
              {/* Print button */}
              <button
                onClick={() => window.print()}
                className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase tracking-wider py-2.5 px-4 rounded-xl flex items-center space-x-1.5 transition-colors shadow-md border border-amber-400"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Rekapitulasi</span>
              </button>
            </div>

            {/* Filtering Controls */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Filter Rekapitulasi:</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="flex-1 md:flex-initial">
                  <label className="text-[9px] font-black uppercase text-slate-400 block mb-1">Jenjang</label>
                  <select
                    value={rekapLevelFilter}
                    onChange={(e) => setRekapLevelFilter(e.target.value as SchoolLevel | 'All')}
                    className="w-full bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 px-3 py-2 focus:outline-none focus:border-indigo-500 shadow-sm"
                  >
                    <option value="All">Semua Jenjang (PAUD/SD/SMP)</option>
                    <option value="PAUD">PAUD (KB/TK)</option>
                    <option value="SD">SD (Sekolah Dasar)</option>
                    <option value="SMP">SMP (Menengah Pertama)</option>
                  </select>
                </div>

                <div className="flex-1 md:flex-initial">
                  <label className="text-[9px] font-black uppercase text-slate-400 block mb-1">Bulan</label>
                  <select
                    value={rekapMonthFilter}
                    onChange={(e) => setRekapMonthFilter(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 px-3 py-2 focus:outline-none focus:border-indigo-500 shadow-sm"
                  >
                    <option value="All">Semua Bulan</option>
                    {months.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 md:flex-initial">
                  <label className="text-[9px] font-black uppercase text-slate-400 block mb-1">Tahun</label>
                  <select
                    value={rekapYearFilter}
                    onChange={(e) => setRekapYearFilter(parseInt(e.target.value) || 0)}
                    className="w-full bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 px-3 py-2 focus:outline-none focus:border-indigo-500 shadow-sm font-mono"
                  >
                    <option value={2026}>2026</option>
                    <option value={2027}>2027</option>
                    <option value={2028}>2028</option>
                  </select>
                </div>
              </div>
            </div>

            {/* KPI Dashboard Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Laporan Masuk</span>
                <div className="flex items-baseline space-x-1.5 mt-2">
                  <span className="text-2xl font-black text-indigo-950 font-mono">{rekapFilteredReports.length}</span>
                  <span className="text-slate-400 text-[10px] font-bold uppercase">Sekolah</span>
                </div>
                <p className="text-[9px] text-slate-400 mt-1 font-medium">Bulan & tahun aktif</p>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Total Keadaan Siswa</span>
                <div className="flex items-baseline space-x-1.5 mt-2">
                  <span className="text-2xl font-black text-emerald-700 font-mono">{rekapSiswaAkhirTotal}</span>
                  <span className="text-slate-400 text-[10px] font-bold uppercase">Siswa</span>
                </div>
                <p className="text-[9px] text-slate-500 mt-1 font-bold font-mono">L: {rekapSiswaAkhirL} | P: {rekapSiswaAkhirP}</p>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Total Guru & Staff</span>
                <div className="flex items-baseline space-x-1.5 mt-2">
                  <span className="text-2xl font-black text-blue-700 font-mono">{rekapTeachersTotal}</span>
                  <span className="text-slate-400 text-[10px] font-bold uppercase">Orang</span>
                </div>
                <p className="text-[9px] text-slate-500 mt-1 font-bold font-mono">L: {rekapTeachersL} | P: {rekapTeachersP}</p>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Presensi Rata-rata Guru</span>
                <div className="flex items-baseline space-x-1.5 mt-2">
                  <span className="text-2xl font-black text-indigo-600 font-mono">{avgAttendance}%</span>
                </div>
                <p className="text-[9px] text-slate-400 mt-1 font-medium">Kehadiran kerja efektif</p>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between col-span-2 lg:col-span-1">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Total Rombel</span>
                <div className="flex items-baseline space-x-1.5 mt-2">
                  <span className="text-2xl font-black text-slate-800 font-mono">{totalRombel}</span>
                  <span className="text-slate-400 text-[10px] font-bold uppercase">Rombel</span>
                </div>
                <p className="text-[9px] text-slate-400 mt-1 font-medium">Kelompok belajar</p>
              </div>
            </div>

            {rekapFilteredReports.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 border-dashed rounded-3xl py-16 text-center text-slate-400">
                <ClipboardList className="w-14 h-14 mx-auto text-slate-300 mb-2.5" />
                <h4 className="text-sm font-black text-slate-700 uppercase">Tidak Ada Data Rekap</h4>
                <p className="text-xs font-bold text-slate-400 max-w-md mx-auto mt-1">Belum ada sekolah yang mengirimkan Laporan Laporan Bulanan pada filter terpilih.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* SECTION 1: KEADAAN GURU DAN PEGAWAI */}
                <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                  <div className="bg-slate-950 border-b border-slate-200 text-white p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider">I. REKAPITULASI KEADAAN GURU DAN PEGAWAI KECAMATAN LALAN</h4>
                        <p className="text-[9px] text-slate-400 uppercase">Status kepegawaian, gender, dan ketidakhadiran kerja ({rekapMonthFilter} {rekapYearFilter})</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Status Breakdown Box */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">BERDASARKAN STATUS KEPEGAWAIAN</span>
                        <div className="space-y-2.5 mt-3">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-600 uppercase flex items-center">
                              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 mr-2"></span>
                              Pegawai Negeri (PNS/CPNS)
                            </span>
                            <span className="font-mono text-slate-900 font-extrabold">{rekapTeachersPNS} ORANG</span>
                          </div>
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-600 uppercase flex items-center">
                              <span className="w-2.5 h-2.5 rounded-full bg-purple-600 mr-2"></span>
                              Pegawai Pemerintah (PPPK)
                            </span>
                            <span className="font-mono text-slate-900 font-extrabold">{rekapTeachersPPPK} ORANG</span>
                          </div>
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-600 uppercase flex items-center">
                              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-2"></span>
                              Honorer / GTT / PTT
                            </span>
                            <span className="font-mono text-slate-900 font-extrabold">{rekapTeachersHonor} ORANG</span>
                          </div>
                        </div>
                      </div>
                      <div className="border-t border-slate-200 pt-3 flex justify-between items-center text-xs font-black uppercase text-indigo-950">
                        <span>Total Pendidik & Staff</span>
                        <span className="font-mono">{rekapTeachersTotal} ORANG</span>
                      </div>
                    </div>

                    {/* Gender Breakdown Box */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">BERDASARKAN JENIS KELAMIN</span>
                        <div className="space-y-3.5 mt-4">
                          <div>
                            <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                              <span>LAKI-LAKI (L)</span>
                              <span className="font-mono text-slate-900 font-extrabold">{rekapTeachersL} ORANG ({rekapTeachersTotal > 0 ? Math.round((rekapTeachersL / rekapTeachersTotal) * 100) : 0}%)</span>
                            </div>
                            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                              <div className="bg-blue-500 h-full rounded-full" style={{ width: `${rekapTeachersTotal > 0 ? (rekapTeachersL / rekapTeachersTotal) * 100 : 0}%` }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                              <span>PEREMPUAN (P)</span>
                              <span className="font-mono text-slate-900 font-extrabold">{rekapTeachersP} ORANG ({rekapTeachersTotal > 0 ? Math.round((rekapTeachersP / rekapTeachersTotal) * 100) : 0}%)</span>
                            </div>
                            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                              <div className="bg-pink-500 h-full rounded-full" style={{ width: `${rekapTeachersTotal > 0 ? (rekapTeachersP / rekapTeachersTotal) * 100 : 0}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-[9px] text-slate-400 leading-normal">Data ditarik secara otomatis dari isian Format 1 Guru & Pegawai di setiap unit kerja sekolah.</p>
                    </div>

                    {/* Absensi Breakdown Box */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">REKAP KETIDAKHADIRAN BULAN INI</span>
                        <div className="grid grid-cols-3 gap-2 mt-3">
                          <div className="bg-red-50 border border-red-100 p-2 text-center rounded-xl">
                            <span className="text-[8px] font-bold text-red-400 block uppercase">Sakit (S)</span>
                            <span className="text-xs font-black text-red-600 font-mono mt-0.5 block">{rekapTeachersSakit}</span>
                          </div>
                          <div className="bg-amber-50 border border-amber-100 p-2 text-center rounded-xl">
                            <span className="text-[8px] font-bold text-amber-400 block uppercase">Izin (I)</span>
                            <span className="text-xs font-black text-amber-600 font-mono mt-0.5 block">{rekapTeachersIzin}</span>
                          </div>
                          <div className="bg-slate-100 border border-slate-200 p-2 text-center rounded-xl">
                            <span className="text-[8px] font-bold text-slate-400 block uppercase">Alpa (A)</span>
                            <span className="text-xs font-black text-slate-600 font-mono mt-0.5 block">{rekapTeachersAlpa}</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-indigo-50 border border-indigo-100 p-2.5 rounded-xl flex justify-between items-center text-xs font-bold">
                        <span className="text-indigo-950 font-black">Total Hari Absen</span>
                        <span className="text-indigo-900 font-mono font-black">{rekapTeachersSakit + rekapTeachersIzin + rekapTeachersAlpa} Hari Kerja</span>
                      </div>
                    </div>
                  </div>

                  {/* Table Breakdown of Teachers by School */}
                  <div className="border-t border-slate-100 overflow-x-auto">
                    <table className="w-full text-left border-collapse text-[10px]">
                      <thead>
                        <tr className="bg-slate-100 font-black text-slate-700 border-b border-slate-200 text-center uppercase tracking-wider text-[9px]">
                          <th className="py-3 px-3 w-10 border-r border-slate-200">NO</th>
                          <th className="py-3 px-3 text-left border-r border-slate-200 min-w-[200px]">NAMA SEKOLAH</th>
                          <th className="py-3 px-2 border-r border-slate-200 w-24">JENJANG</th>
                          <th className="py-3 px-2 border-r border-slate-200 w-24">TOTAL GURU</th>
                          <th className="py-3 px-2 border-r border-slate-200 w-20">PNS</th>
                          <th className="py-3 px-2 border-r border-slate-200 w-20">PPPK</th>
                          <th className="py-3 px-2 border-r border-slate-200 w-20">HONORER</th>
                          <th className="py-3 px-2 border-r border-slate-200 w-24">PRESENSI (%)</th>
                          <th className="py-3 px-2 w-32">ABSEN (S / I / A)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-center">
                        {rekapFilteredReports.map((report, idx) => {
                          let pns = 0, pppk = 0, honor = 0;
                          let s = 0, i = 0, a = 0;
                          
                          const list = report.teacherReports && report.teacherReports.length > 0 ? report.teacherReports : getFallbackTeacherReports(report.schoolName);
                          list.forEach(t => {
                            const type = (t.jenisPegawai || '').toUpperCase();
                            if (type.includes('PNS') || type.includes('CPNS')) pns++;
                            else if (type.includes('PPPK')) pppk++;
                            else honor++;

                            if (t.absensi) {
                              s += (t.absensi.s || 0);
                              i += (t.absensi.i || 0);
                              a += (t.absensi.a || 0);
                            }
                          });

                          return (
                            <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                              <td className="py-2.5 px-3 border-r border-slate-200 font-bold text-slate-400">{idx + 1}</td>
                              <td className="py-2.5 px-3 border-r border-slate-200 text-left font-black text-slate-800 uppercase">{report.schoolName}</td>
                              <td className="py-2.5 px-2 border-r border-slate-200">
                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                                  report.level === 'SD' 
                                    ? 'bg-red-100 text-red-700' 
                                    : report.level === 'SMP' 
                                      ? 'bg-blue-100 text-blue-700' 
                                      : 'bg-green-100 text-green-700'
                                }`}>
                                  {report.level}
                                </span>
                              </td>
                              <td className="py-2.5 px-2 border-r border-slate-200 font-mono font-black text-slate-900">{report.teacherCount}</td>
                              <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-slate-600">{pns}</td>
                              <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-slate-600">{pppk}</td>
                              <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-slate-600">{honor}</td>
                              <td className="py-2.5 px-2 border-r border-slate-200 font-mono font-extrabold text-indigo-600">{report.teacherAttendanceRecap}%</td>
                              <td className="py-2.5 px-2 font-mono text-slate-500 text-[9px]">
                                <span className="text-red-600 font-bold">{s}S</span> / <span className="text-amber-600 font-bold">{i}I</span> / <span className="text-slate-500 font-bold">{a}A</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SECTION 2: KEADAAN SISWA */}
                <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                  <div className="bg-slate-950 border-b border-slate-200 text-white p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="bg-emerald-600 text-white p-1.5 rounded-lg">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider">II. REKAPITULASI KEADAAN SISWA KECAMATAN LALAN</h4>
                        <p className="text-[9px] text-slate-400 uppercase">Pergerakan mutasi, pemetaan agama, persebaran umur, dan ketidakhadiran siswa ({rekapMonthFilter} {rekapYearFilter})</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Dynamic grids for statistics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Student Mutation Table Card */}
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">REKAP MUTASI BULANAN SISWA</span>
                          <table className="w-full text-left border-collapse mt-3 text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 text-[10px] font-black text-slate-400 uppercase text-center">
                                <th className="pb-1.5 text-left">KEADAAN</th>
                                <th className="pb-1.5 w-12">L</th>
                                <th className="pb-1.5 w-12">P</th>
                                <th className="pb-1.5 w-16 bg-slate-100 font-bold">TOTAL</th>
                              </tr>
                            </thead>
                            <tbody className="font-bold text-center">
                              <tr className="border-b border-slate-200">
                                <td className="py-2 text-left text-slate-600">Awal Bulan Lalu</td>
                                <td className="py-2 font-mono text-slate-700">{rekapSiswaAwalL}</td>
                                <td className="py-2 font-mono text-slate-700">{rekapSiswaAwalP}</td>
                                <td className="py-2 font-mono text-slate-900 bg-slate-100/50">{rekapSiswaAwalL + rekapSiswaAwalP}</td>
                              </tr>
                              <tr className="border-b border-slate-200 text-emerald-600">
                                <td className="py-2 text-left">Masuk Bulan Ini (+)</td>
                                <td className="py-2 font-mono">{rekapSiswaMasukL}</td>
                                <td className="py-2 font-mono">{rekapSiswaMasukP}</td>
                                <td className="py-2 font-mono bg-slate-100/50">{rekapSiswaMasukL + rekapSiswaMasukP}</td>
                              </tr>
                              <tr className="border-b border-slate-200 text-rose-600">
                                <td className="py-2 text-left">Keluar Bulan Ini (-)</td>
                                <td className="py-2 font-mono">{rekapSiswaKeluarL}</td>
                                <td className="py-2 font-mono">{rekapSiswaKeluarP}</td>
                                <td className="py-2 font-mono bg-slate-100/50">{rekapSiswaKeluarL + rekapSiswaKeluarP}</td>
                              </tr>
                              <tr className="text-indigo-950 font-black">
                                <td className="py-2 text-left">Keadaan Nyata Akhir</td>
                                <td className="py-2 font-mono">{rekapSiswaAkhirL}</td>
                                <td className="py-2 font-mono">{rekapSiswaAkhirP}</td>
                                <td className="py-2 font-mono bg-slate-100">{rekapSiswaAkhirTotal}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <p className="text-[8.5px] text-slate-400 italic">Rumus: Keadaan Akhir = Awal + Masuk - Keluar</p>
                      </div>

                      {/* Student Religion Card */}
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">PEMETAAN AGAMA SISWA</span>
                          <div className="space-y-1.5 mt-3">
                            {Object.entries(rekapAgamaCounts).map(([relKey, val]) => {
                              const tot = val.L + val.P;
                              if (tot === 0) return null;
                              return (
                                <div key={relKey} className="flex justify-between items-center text-xs font-bold text-slate-600">
                                  <span className="uppercase flex items-center">
                                    <span className={`w-2 h-2 rounded-full mr-2 ${
                                      relKey === 'islam' ? 'bg-green-500' :
                                      relKey === 'kristen' ? 'bg-blue-500' :
                                      relKey === 'katholik' ? 'bg-purple-500' :
                                      relKey === 'hindu' ? 'bg-amber-500' :
                                      relKey === 'budha' ? 'bg-red-500' : 'bg-slate-400'
                                    }`}></span>
                                    {relKey}
                                  </span>
                                  <span className="font-mono text-slate-900 font-extrabold">{tot} <span className="text-[9px] text-slate-400 font-medium">({val.L}L/{val.P}P)</span></span>
                                </div>
                              );
                            })}
                            {Object.values(rekapAgamaCounts).reduce((sum, v) => sum + v.L + v.P, 0) === 0 && (
                              <p className="text-[10px] text-slate-400">Tidak ada rincian agama</p>
                            )}
                          </div>
                        </div>
                        <p className="text-[9px] text-slate-400 leading-normal">Data dikompilasi dari isian perincian agama siswa di format 2.</p>
                      </div>

                      {/* Age and Student absences Card */}
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">REKAPITULASI USIA SISWA</span>
                          <div className="grid grid-cols-5 gap-2 mt-2.5">
                            {Object.entries(rekapAgeCounts).map(([age, count]) => {
                              if (count === 0) return null;
                              return (
                                <div key={age} className="bg-white border border-slate-100 p-1 rounded text-center shadow-sm">
                                  <span className="text-[8px] font-bold text-slate-400 block">{age} Th</span>
                                  <span className="text-xs font-black text-slate-700 font-mono block mt-0.5">{count}</span>
                                </div>
                              );
                            })}
                            {Object.values(rekapAgeCounts).reduce((sum, v) => sum + v, 0) === 0 && (
                              <p className="text-[10px] text-slate-400 col-span-full">Tidak ada rincian umur</p>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-slate-200 pt-3">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-2">ABSENSI / KETIDAKHADIRAN SISWA</span>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="bg-red-50 text-center p-1.5 rounded-lg border border-red-100 text-red-600">
                              <span className="text-[8px] font-bold block uppercase text-red-400">Sakit</span>
                              <span className="text-xs font-black font-mono">{rekapSiswaSakit}</span>
                            </div>
                            <div className="bg-amber-50 text-center p-1.5 rounded-lg border border-amber-100 text-amber-600">
                              <span className="text-[8px] font-bold block uppercase text-amber-400">Izin</span>
                              <span className="text-xs font-black font-mono">{rekapSiswaIzin}</span>
                            </div>
                            <div className="bg-slate-100 text-center p-1.5 rounded-lg border border-slate-200 text-slate-600">
                              <span className="text-[8px] font-bold block uppercase text-slate-400">Alfa</span>
                              <span className="text-xs font-black font-mono">{rekapSiswaAlpa}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Detailed Table breakdown of Students by School */}
                    <div className="border border-slate-200 rounded-2xl overflow-x-auto mt-4">
                      <table className="w-full text-left border-collapse text-[10px]">
                        <thead>
                          <tr className="bg-slate-100 font-black text-slate-700 border-b border-slate-200 text-center uppercase tracking-wider text-[9px]">
                            <th className="py-2.5 px-3 w-10 border-r border-slate-200" rowSpan={2}>NO</th>
                            <th className="py-2.5 px-3 text-left border-r border-slate-200 min-w-[180px]" rowSpan={2}>NAMA SEKOLAH</th>
                            <th className="py-2.5 px-2 border-r border-slate-200 w-24" rowSpan={2}>JENJANG</th>
                            <th className="py-2.5 px-2 border-r border-slate-200 w-16" rowSpan={2}>ROMBEL</th>
                            <th className="py-1 px-2 border-r border-slate-200 border-b border-slate-200" colSpan={3}>SISWA AWAL</th>
                            <th className="py-1 px-2 border-r border-slate-200 border-b border-slate-200 text-emerald-600" colSpan={2}>MASUK</th>
                            <th className="py-1 px-2 border-r border-slate-200 border-b border-slate-200 text-rose-600" colSpan={2}>KELUAR</th>
                            <th className="py-1 px-2 border-r border-slate-200 border-b border-slate-200 text-indigo-950" colSpan={3}>SISWA AKHIR</th>
                            <th className="py-2.5 px-2 w-28" rowSpan={2}>ABSEN (S/I/A)</th>
                          </tr>
                          <tr className="bg-slate-50 font-bold text-slate-500 border-b border-slate-200 text-center uppercase text-[8px]">
                            <th className="py-1.5 px-1 border-r border-slate-200">L</th>
                            <th className="py-1.5 px-1 border-r border-slate-200">P</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 bg-slate-100 text-slate-700 font-black">T</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 text-emerald-600">L</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 text-emerald-600">P</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 text-rose-600">L</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 text-rose-600">P</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 text-indigo-900">L</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 text-indigo-900">P</th>
                            <th className="py-1.5 px-1 border-r border-slate-200 bg-indigo-50 text-indigo-950 font-black">T</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium text-center">
                          {rekapFilteredReports.map((report, idx) => {
                            const ssr = report.studentStatusReport;
                            if (!ssr) return null;

                            const awalWni = sumRowDataLP(ssr.awalBulanLaluWni);
                            const awalWna = sumRowDataLP(ssr.awalBulanLaluWna);
                            const awalL = awalWni.L + awalWna.L;
                            const awalP = awalWni.P + awalWna.P;
                            const awalTot = awalL + awalP;

                            const masukWni = sumRowDataLP(ssr.masukBulanIniWni);
                            const masukWna = sumRowDataLP(ssr.masukBulanIniWna);
                            const masukL = masukWni.L + masukWna.L;
                            const masukP = masukWni.P + masukWna.P;

                            const keluarWni = sumRowDataLP(ssr.keluarBulanIniWni);
                            const keluarWna = sumRowDataLP(ssr.keluarBulanIniWna);
                            const keluarL = keluarWni.L + keluarWna.L;
                            const keluarP = keluarWni.P + keluarWna.P;

                            const akhirL = awalL + masukL - keluarL;
                            const akhirP = awalP + masukP - keluarP;
                            const akhirTot = akhirL + akhirP;

                            let s = 0, i = 0, a = 0;
                            if (ssr.ketidakhadiran) {
                              if (ssr.ketidakhadiran.sakit) {
                                Object.values(ssr.ketidakhadiran.sakit).forEach(v => { s += v || 0; });
                              }
                              if (ssr.ketidakhadiran.izin) {
                                Object.values(ssr.ketidakhadiran.izin).forEach(v => { i += v || 0; });
                              }
                              if (ssr.ketidakhadiran.alfa) {
                                Object.values(ssr.ketidakhadiran.alfa).forEach(v => { a += v || 0; });
                              }
                            }

                            return (
                              <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                                <td className="py-2 border-r border-slate-200 font-bold text-slate-400">{idx + 1}</td>
                                <td className="py-2 border-r border-slate-200 text-left font-black text-slate-800 uppercase">{report.schoolName}</td>
                                <td className="py-2 border-r border-slate-200">
                                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                                    report.level === 'SD' 
                                      ? 'bg-red-100 text-red-700' 
                                      : report.level === 'SMP' 
                                        ? 'bg-blue-100 text-blue-700' 
                                        : 'bg-green-100 text-green-700'
                                  }`}>
                                    {report.level}
                                  </span>
                                </td>
                                <td className="py-2 border-r border-slate-200 font-mono font-bold text-slate-700">{ssr.rombelCount || 0}</td>
                                
                                {/* Siswa Awal */}
                                <td className="py-2 border-r border-slate-100 font-mono text-slate-600 text-[9.5px]">{awalL}</td>
                                <td className="py-2 border-r border-slate-100 font-mono text-slate-600 text-[9.5px]">{awalP}</td>
                                <td className="py-2 border-r border-slate-200 font-mono text-slate-700 bg-slate-100/50 font-black text-[9.5px]">{awalTot}</td>

                                {/* Masuk */}
                                <td className="py-2 border-r border-slate-100 font-mono text-emerald-600 text-[9.5px]">{masukL || '-'}</td>
                                <td className="py-2 border-r border-slate-200 font-mono text-emerald-600 text-[9.5px]">{masukP || '-'}</td>

                                {/* Keluar */}
                                <td className="py-2 border-r border-slate-100 font-mono text-rose-600 text-[9.5px]">{keluarL || '-'}</td>
                                <td className="py-2 border-r border-slate-200 font-mono text-rose-600 text-[9.5px]">{keluarP || '-'}</td>

                                {/* Siswa Akhir */}
                                <td className="py-2 border-r border-slate-100 font-mono text-indigo-900 text-[9.5px]">{akhirL}</td>
                                <td className="py-2 border-r border-slate-100 font-mono text-indigo-900 text-[9.5px]">{akhirP}</td>
                                <td className="py-2 border-r border-slate-200 font-mono text-indigo-950 bg-indigo-50 font-black text-[10px]">{akhirTot}</td>

                                {/* Absensi */}
                                <td className="py-2 font-mono text-slate-500 text-[9px]">
                                  <span className="text-red-500 font-bold">{s || '-'}</span>/<span className="text-amber-500 font-bold">{i || '-'}</span>/<span className="text-slate-400 font-bold">{a || '-'}</span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* SUB-TAB 2: SUBMIT REPORT BUILDER */}
      {activeSubTab === 'submit' && isSchool && (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-fade-in no-print">
          <div className="bg-indigo-950 text-white p-4 flex items-center justify-between border-b-2 border-amber-500">
            <div className="flex items-center space-x-2">
              <ClipboardList className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider">Formulir Laporan Bulanan Sekolah Resmi</h3>
                <p className="text-[9px] text-slate-300">Penyusunan Keadaan Murid, Guru, Pegawai, dan Sarpras ({session.schoolName})</p>
              </div>
            </div>
            <div className="text-right">
              <span className="bg-amber-500 text-indigo-950 text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded">
                DRAFT FORMULIR
              </span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            
            {/* STEPPER NAVIGATION */}
            <div className="flex flex-col sm:flex-row border-b border-slate-200">
              <button
                type="button"
                onClick={() => setActiveFormStep('pendidik')}
                className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-wider border-b-2 transition-all ${
                  activeFormStep === 'pendidik'
                    ? 'border-indigo-900 text-indigo-900 bg-indigo-50/40'
                    : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                1. Guru & Pegawai (Format 1)
              </button>
              <button
                type="button"
                onClick={() => setActiveFormStep('siswa')}
                className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-wider border-b-2 transition-all ${
                  activeFormStep === 'siswa'
                    ? 'border-indigo-900 text-indigo-900 bg-indigo-50/40'
                    : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                2. Keadaan Siswa (Format 2)
              </button>
              <button
                type="button"
                onClick={() => setActiveFormStep('sarpras')}
                className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-wider border-b-2 transition-all ${
                  activeFormStep === 'sarpras'
                    ? 'border-indigo-900 text-indigo-900 bg-indigo-50/40'
                    : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                3. Sarana Prasarana (Format 3)
              </button>
              <button
                type="button"
                onClick={() => setActiveFormStep('operasional')}
                className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-wider border-b-2 transition-all ${
                  activeFormStep === 'operasional'
                    ? 'border-indigo-900 text-indigo-900 bg-indigo-50/40'
                    : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                4. KBM Operasional
              </button>
            </div>

            {/* STEP 1: INFORMASI UMUM & STATISTIK SISWA (ONLY SHOWS ON pendidik STEP) */}
            {activeFormStep === 'pendidik' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-4">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-xs font-black text-indigo-900 uppercase tracking-wider flex items-center">
                      <span className="bg-indigo-100 text-indigo-950 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black mr-2">I</span>
                      INFORMASI UMUM & STATISTIK MURID
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Bulan Laporan</label>
                      <select
                        value={formMonth}
                        onChange={(e) => setFormMonth(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-bold"
                      >
                        {months.map(m => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tahun Laporan</label>
                      <input
                        type="number"
                        required
                        value={formYear}
                        onChange={(e) => setFormYear(parseInt(e.target.value) || 2026)}
                        className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-mono font-bold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Siswa Laki-Laki (L) - Auto</label>
                      <input
                        type="number"
                        readOnly
                        value={formStudentM}
                        className="w-full bg-slate-100 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none text-slate-400 font-mono font-bold cursor-not-allowed"
                        title="Dihitung otomatis dari tabel Format 2"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Siswa Perempuan (P) - Auto</label>
                      <input
                        type="number"
                        readOnly
                        value={formStudentF}
                        className="w-full bg-slate-100 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none text-slate-400 font-mono font-bold cursor-not-allowed"
                        title="Dihitung otomatis dari tabel Format 2"
                      />
                    </div>
                  </div>
                </div>

                {/* STEP 2: KEADAAN GURU & PEGAWAI (FORMAT 1) */}
                <div className="space-y-4">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-xs font-black text-indigo-900 uppercase tracking-wider flex items-center">
                      <span className="bg-indigo-100 text-indigo-950 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black mr-2">II</span>
                      FORMAT 1: DAFTAR KEADAAN GURU & PEGAWAI BULAN {formMonth.toUpperCase()} {formYear}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                      Lengkapi data profil pendidik di bawah ini. Serta isi **JJM** (Jam Mengajar Mingguan) dan **Absensi Bulanan (Sakit / Izin / Alpa)** secara langsung pada tabel.
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-[11px]">
                        <thead>
                          <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[9px] tracking-wider">
                            <th className="py-2.5 px-3 w-10 text-center">No</th>
                            <th className="py-2.5 px-3 min-w-[150px]">Nama Lengkap / NIP</th>
                            <th className="py-2.5 px-3 text-center">L/P</th>
                            <th className="py-2.5 px-3">Tempat, Tgl Lahir</th>
                            <th className="py-2.5 px-3">Agama</th>
                            <th className="py-2.5 px-3">Pangkat & TMT</th>
                            <th className="py-2.5 px-3">Masa Kerja (Th/Bl)</th>
                            <th className="py-2.5 px-3">Pendidikan</th>
                            <th className="py-2.5 px-3">Jabatan</th>
                            <th className="py-2.5 px-3 text-center">Pegawai</th>
                            <th className="py-2.5 px-3 text-center w-14">JJM</th>
                            <th className="py-2.5 px-3 text-center w-36">Absensi (S / I / A)</th>
                            <th className="py-2.5 px-3 text-center w-20">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {tempTeacherReports.map((tr, index) => (
                            <tr key={tr.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-2 px-3 text-center font-bold text-slate-400">{index + 1}</td>
                              <td className="py-2 px-3">
                                <span className="block font-extrabold text-slate-800 uppercase">{tr.name}</span>
                                <span className="block text-[9px] text-slate-400 font-mono">NIP: {tr.nip}</span>
                              </td>
                              <td className="py-2 px-3 text-center">
                                <span className="font-extrabold text-slate-600">{tr.gender}</span>
                              </td>
                              <td className="py-2 px-3 font-medium text-slate-700">{tr.birthPlaceDate}</td>
                              <td className="py-2 px-3 font-medium text-slate-700">{tr.agama}</td>
                              <td className="py-2 px-3">
                                <span className="block font-bold text-slate-700">{tr.pangkatGolongan}</span>
                                <span className="block text-[9px] text-slate-400 font-mono">TMT: {tr.tmt}</span>
                              </td>
                              <td className="py-2 px-3 font-bold text-slate-700">
                                {tr.masaKerjaTahun} Th {tr.masaKerjaBulan} Bl
                              </td>
                              <td className="py-2 px-3 font-semibold text-slate-700">{tr.pendidikanTerakhir}</td>
                              <td className="py-2 px-3 font-extrabold text-slate-800">{tr.jabatan}</td>
                              <td className="py-2 px-3 text-center">
                                <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-black uppercase ${
                                  ['PNS', 'CPNS', 'PPPK'].includes(tr.jenisPegawai) 
                                    ? 'bg-blue-100 text-blue-800' 
                                    : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {tr.jenisPegawai}
                                </span>
                              </td>
                              
                              {/* Inline JJM input */}
                              <td className="py-2 px-3 text-center">
                                <input
                                  type="number"
                                  min={0}
                                  value={tr.jjmMinggu}
                                  onChange={(e) => handleUpdateInline(tr.id, 'jjmMinggu', parseInt(e.target.value) || 0)}
                                  className="w-full text-center bg-slate-50 border border-slate-200 rounded px-1.5 py-1 font-mono font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                                />
                              </td>

                              {/* Inline Absensi S/I/A inputs */}
                              <td className="py-2 px-3">
                                <div className="flex items-center space-x-1 justify-center">
                                  <div className="flex items-center space-x-1">
                                    <span className="text-[9px] font-extrabold text-red-500">S:</span>
                                    <input
                                      type="number"
                                      min={0}
                                      value={tr.absensi.s}
                                      onChange={(e) => handleUpdateInline(tr.id, 's', parseInt(e.target.value) || 0)}
                                      className="w-8 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <span className="text-[9px] font-extrabold text-amber-500">I:</span>
                                    <input
                                      type="number"
                                      min={0}
                                      value={tr.absensi.i}
                                      onChange={(e) => handleUpdateInline(tr.id, 'i', parseInt(e.target.value) || 0)}
                                      className="w-8 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <span className="text-[9px] font-extrabold text-slate-400">A:</span>
                                    <input
                                      type="number"
                                      min={0}
                                      value={tr.absensi.a}
                                      onChange={(e) => handleUpdateInline(tr.id, 'a', parseInt(e.target.value) || 0)}
                                      className="w-8 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                </div>
                              </td>

                              {/* Action - edit profile details */}
                              <td className="py-2 px-3 text-center">
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditProfile(tr)}
                                  className="text-indigo-600 hover:text-indigo-950 p-1 hover:bg-indigo-50 rounded transition-colors inline-flex items-center space-x-0.5 font-bold uppercase text-[9px] tracking-wide"
                                  title="Ubah detail profil guru"
                                >
                                  <Edit2 className="w-3 h-3" />
                                  <span>Profil</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="bg-indigo-50 p-3.5 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
                      <div className="flex items-center space-x-2 text-indigo-950 font-semibold">
                        <Users className="w-4 h-4 text-indigo-600" />
                        <span>Total Pegawai Terdata: <strong className="font-extrabold">{totalTeachers} Orang</strong></span>
                      </div>
                      <div className="flex items-center space-x-3 text-indigo-950 font-semibold">
                        <span>Mangkir/Absen Bulan Ini: <strong className="font-extrabold text-red-600">{totalAbsences} Hari-Kerja</strong></span>
                        <span className="bg-indigo-200 text-indigo-950 px-2.5 py-1 rounded-full text-[10px] font-black">
                          Kalkulasi Kehadiran Guru: {attendancePercentage}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation Button to Next Step */}
                <div className="flex justify-end border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveFormStep('siswa')}
                    className="bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-lg flex items-center space-x-2 shadow-sm transition-all"
                  >
                    <span>Lanjut ke Keadaan Siswa (Format 2) →</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: KEADAAN SISWA & SISWI (FORMAT 2) */}
            {activeFormStep === 'siswa' && studentStatusReport && (() => {
              const activeFormLevel = session.schoolLevel || 'SD';
              const currentKelasKeys = getKelasKeysForLevel(activeFormLevel);
              const currentAgeKeys = getAgeKeysForLevel(activeFormLevel);
              
              return (
                <div className="space-y-6 animate-fade-in">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-xs font-black text-indigo-900 uppercase tracking-wider flex items-center">
                      <span className="bg-indigo-100 text-indigo-950 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black mr-2">II</span>
                      FORMAT 2: DATA KEADAAN MUTASI SISWA / SISWI ({activeFormLevel})
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Silakan isi data keadaan siswa sesuai data mutasi (Awal Bulan Lalu, Mutasi Masuk, Mutasi Keluar), ketidakhadiran, serta detail kelas.
                    </p>
                  </div>

                  {/* Rombel count input */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-1 w-full md:w-56">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Jumlah Rombongan Belajar (Rombel)</label>
                      <input
                        type="number"
                        required
                        min={1}
                        value={studentStatusReport.rombelCount}
                        onChange={(e) => setStudentStatusReport(prev => prev ? { ...prev, rombelCount: parseInt(e.target.value) || 1 } : null)}
                        className="w-full bg-white border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-bold font-mono"
                      />
                    </div>
                    <div className="text-[11px] text-indigo-950 font-semibold bg-indigo-50 px-3.5 py-2.5 rounded-lg border border-indigo-100">
                      Total Murid Akhir Bulan Ini (Kalkulasi): <strong className="text-indigo-900 font-black">{formStudentM} L / {formStudentF} P (Total {formStudentM + formStudentF} Murid)</strong>.
                    </div>
                  </div>

                  {/* Subsections navigation */}
                  <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-2">
                    {[
                      { id: 'jenjang_mutasi', label: `👥 Kelas (${currentKelasKeys[0]} - ${currentKelasKeys[currentKelasKeys.length - 1]})`, icon: 'Jenjang' },
                      { id: 'umur_mutasi', label: `🎂 Umur (${currentAgeKeys[0]} - ${currentAgeKeys[currentAgeKeys.length - 1]} Th)`, icon: 'Umur' },
                      { id: 'agama_mutasi', label: '🕌 Agama', icon: 'Agama' },
                      { id: 'absen_siswa', label: '❌ Ketidakhadiran', icon: 'Absen' },
                      { id: 'detail_kelas', label: '📊 Detail Kelas', icon: 'Breakdown' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSiswaSubSection(sub.id as any)}
                        className={`px-3 py-2 text-[10px] font-black uppercase tracking-wide rounded-lg border transition-all ${
                          siswaSubSection === sub.id
                            ? 'bg-amber-500 text-indigo-950 border-amber-500 shadow-sm'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>

                  {/* Subsection Content: Jenjang Mutasi */}
                  {siswaSubSection === 'jenjang_mutasi' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full text-left border-collapse text-[10px]">
                          <thead>
                            <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[9px]">
                              <th className="py-2.5 px-3" rowSpan={2}>MUTASI & KEADAAN MURID</th>
                              {currentKelasKeys.map(k => (
                                <th key={k} className="py-1 px-2 text-center border-l border-slate-200" colSpan={2}>KELAS {k}</th>
                              ))}
                            </tr>
                            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-center text-[8px]">
                              {currentKelasKeys.map(k => (
                                <React.Fragment key={k}>
                                  <th className="py-1 px-1 border-l border-slate-200">L</th>
                                  <th className="py-1 px-1">P</th>
                                </React.Fragment>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[
                              { path: 'awalBulanLaluWni', label: '1. AWAL BULAN LALU (WNI)' },
                              { path: 'keluarBulanIniWni', label: '2. KELUAR BULAN INI (WNI)' },
                              { path: 'masukBulanIniWni', label: '3. MASUK BULAN INI (WNI)' },
                            ].map(row => (
                              <tr key={row.path} className="hover:bg-slate-50/50">
                                <td className="py-2 px-3 font-bold text-slate-700">{row.label}</td>
                                {currentKelasKeys.map(kelas => (
                                  <React.Fragment key={kelas}>
                                    <td className="py-1 px-1 border-l border-slate-100">
                                      <input
                                        type="number"
                                        min={0}
                                        value={(studentStatusReport as any)[row.path]?.jenjang[kelas]?.L || 0}
                                        onChange={(e) => updateStudentField(row.path as any, 'jenjang', kelas, 'L', parseInt(e.target.value) || 0)}
                                        className="w-10 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold focus:bg-white"
                                      />
                                    </td>
                                    <td className="py-1 px-1">
                                      <input
                                        type="number"
                                        min={0}
                                        value={(studentStatusReport as any)[row.path]?.jenjang[kelas]?.P || 0}
                                        onChange={(e) => updateStudentField(row.path as any, 'jenjang', kelas, 'P', parseInt(e.target.value) || 0)}
                                        className="w-10 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold focus:bg-white"
                                      />
                                    </td>
                                  </React.Fragment>
                                ))}
                              </tr>
                            ))}
                            
                            {/* Calculated Akhir Bulan Ini Row */}
                            <tr className="bg-indigo-50/50 font-black text-indigo-950">
                              <td className="py-2.5 px-3 uppercase text-slate-900 font-extrabold">4. Akhir Bulan Ini (Kalkulasi)</td>
                              {currentKelasKeys.map(kelas => {
                                const awalL = (studentStatusReport.awalBulanLaluWni.jenjang[kelas]?.L || 0) + (studentStatusReport.awalBulanLaluWna.jenjang[kelas]?.L || 0);
                                const awalP = (studentStatusReport.awalBulanLaluWni.jenjang[kelas]?.P || 0) + (studentStatusReport.awalBulanLaluWna.jenjang[kelas]?.P || 0);
                                const keluarL = (studentStatusReport.keluarBulanIniWni.jenjang[kelas]?.L || 0) + (studentStatusReport.keluarBulanIniWna.jenjang[kelas]?.L || 0);
                                const keluarP = (studentStatusReport.keluarBulanIniWni.jenjang[kelas]?.P || 0) + (studentStatusReport.keluarBulanIniWna.jenjang[kelas]?.P || 0);
                                const masukL = (studentStatusReport.masukBulanIniWni.jenjang[kelas]?.L || 0) + (studentStatusReport.masukBulanIniWna.jenjang[kelas]?.L || 0);
                                const masukP = (studentStatusReport.masukBulanIniWni.jenjang[kelas]?.P || 0) + (studentStatusReport.masukBulanIniWna.jenjang[kelas]?.P || 0);

                                const akhirL = Math.max(0, awalL - keluarL + masukL);
                                const akhirP = Math.max(0, awalP - keluarP + masukP);

                                return (
                                  <React.Fragment key={kelas}>
                                    <td className="py-2 px-1 text-center font-mono border-l border-indigo-100 bg-indigo-50">{akhirL}</td>
                                    <td className="py-2 px-1 text-center font-mono bg-indigo-50">{akhirP}</td>
                                  </React.Fragment>
                                );
                              })}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Subsection Content: Umur Mutasi */}
                  {siswaSubSection === 'umur_mutasi' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full text-left border-collapse text-[10px]">
                          <thead>
                            <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[9px] text-center">
                              <th className="py-2.5 px-3 text-left">MUTASI BERDASARKAN UMUR (TAHUN)</th>
                              {currentAgeKeys.map(u => (
                                <th key={u} className="py-2.5 px-2 border-l border-slate-200 w-16">{u} TH</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-center">
                            {[
                              { path: 'awalBulanLaluWni', label: '1. AWAL BULAN LALU (WNI)' },
                              { path: 'keluarBulanIniWni', label: '2. KELUAR BULAN INI (WNI)' },
                              { path: 'masukBulanIniWni', label: '3. MASUK BULAN INI (WNI)' },
                            ].map(row => (
                              <tr key={row.path} className="hover:bg-slate-50/50">
                                <td className="py-2 px-3 font-bold text-slate-700 text-left">{row.label}</td>
                                {currentAgeKeys.map(u => (
                                  <td key={u} className="py-1 px-1 border-l border-slate-100">
                                    <input
                                      type="number"
                                      min={0}
                                      value={(studentStatusReport as any)[row.path]?.umur[u] || 0}
                                      onChange={(e) => updateStudentField(row.path as any, 'umur', u, null, parseInt(e.target.value) || 0)}
                                      className="w-12 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold focus:bg-white"
                                    />
                                  </td>
                                ))}
                              </tr>
                            ))}
                            
                            {/* Calculated Akhir Bulan Ini Row */}
                            <tr className="bg-indigo-50/50 font-black text-indigo-950">
                              <td className="py-2.5 px-3 uppercase text-slate-900 font-extrabold text-left">4. Akhir Bulan Ini (Kalkulasi)</td>
                              {currentAgeKeys.map(u => {
                                const awal = (studentStatusReport.awalBulanLaluWni.umur[u] || 0) + (studentStatusReport.awalBulanLaluWna.umur[u] || 0);
                                const keluar = (studentStatusReport.keluarBulanIniWni.umur[u] || 0) + (studentStatusReport.keluarBulanIniWna.umur[u] || 0);
                                const masuk = (studentStatusReport.masukBulanIniWni.umur[u] || 0) + (studentStatusReport.masukBulanIniWna.umur[u] || 0);
                                const akhir = Math.max(0, awal - keluar + masuk);

                                return (
                                  <td key={u} className="py-2.5 px-1 font-mono border-l border-indigo-100 bg-indigo-50">{akhir}</td>
                                );
                              })}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Subsection Content: Agama Mutasi */}
                  {siswaSubSection === 'agama_mutasi' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full text-left border-collapse text-[10px]">
                          <thead>
                            <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[9px]">
                              <th className="py-2.5 px-3" rowSpan={2}>MUTASI BERDASARKAN AGAMA</th>
                              <th className="py-1 px-2 text-center border-l border-slate-200" colSpan={2}>ISLAM</th>
                              <th className="py-1 px-2 text-center border-l border-slate-200" colSpan={2}>KRISTEN</th>
                              <th className="py-1 px-2 text-center border-l border-slate-200" colSpan={2}>KATHOLIK</th>
                              <th className="py-1 px-2 text-center border-l border-slate-200" colSpan={2}>HINDU</th>
                              <th className="py-1 px-2 text-center border-l border-slate-200" colSpan={2}>BUDHA</th>
                              <th className="py-1 px-2 text-center border-l border-slate-200" colSpan={2}>LAINNYA</th>
                            </tr>
                            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-center text-[8px]">
                              <th className="py-1 px-1 border-l border-slate-200">L</th>
                              <th className="py-1 px-1">P</th>
                              <th className="py-1 px-1 border-l border-slate-200">L</th>
                              <th className="py-1 px-1">P</th>
                              <th className="py-1 px-1 border-l border-slate-200">L</th>
                              <th className="py-1 px-1">P</th>
                              <th className="py-1 px-1 border-l border-slate-200">L</th>
                              <th className="py-1 px-1">P</th>
                              <th className="py-1 px-1 border-l border-slate-200">L</th>
                              <th className="py-1 px-1">P</th>
                              <th className="py-1 px-1 border-l border-slate-200">L</th>
                              <th className="py-1 px-1">P</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[
                              { path: 'awalBulanLaluWni', label: '1. AWAL BULAN LALU (WNI)' },
                              { path: 'keluarBulanIniWni', label: '2. KELUAR BULAN INI (WNI)' },
                              { path: 'masukBulanIniWni', label: '3. MASUK BULAN INI (WNI)' },
                            ].map(row => (
                              <tr key={row.path} className="hover:bg-slate-50/50">
                                <td className="py-2 px-3 font-bold text-slate-700">{row.label}</td>
                                {["islam", "kristen", "katholik", "hindu", "budha", "lainnya"].map(rel => (
                                  <React.Fragment key={rel}>
                                    <td className="py-1 px-1 border-l border-slate-100">
                                      <input
                                        type="number"
                                        min={0}
                                        value={(studentStatusReport as any)[row.path]?.agama[rel]?.L || 0}
                                        onChange={(e) => updateStudentField(row.path as any, 'agama', rel, 'L', parseInt(e.target.value) || 0)}
                                        className="w-10 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold focus:bg-white"
                                      />
                                    </td>
                                    <td className="py-1 px-1">
                                      <input
                                        type="number"
                                        min={0}
                                        value={(studentStatusReport as any)[row.path]?.agama[rel]?.P || 0}
                                        onChange={(e) => updateStudentField(row.path as any, 'agama', rel, 'P', parseInt(e.target.value) || 0)}
                                        className="w-10 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono font-bold focus:bg-white"
                                      />
                                    </td>
                                  </React.Fragment>
                                ))}
                              </tr>
                            ))}
                            
                            {/* Calculated Akhir Bulan Ini Row */}
                            <tr className="bg-indigo-50/50 font-black text-indigo-950">
                              <td className="py-2.5 px-3 uppercase text-slate-900 font-extrabold">4. Akhir Bulan Ini (Kalkulasi)</td>
                              {["islam", "kristen", "katholik", "hindu", "budha", "lainnya"].map(rel => {
                                const awalL = ((studentStatusReport.awalBulanLaluWni.agama as any)[rel]?.L || 0) + ((studentStatusReport.awalBulanLaluWna.agama as any)[rel]?.L || 0);
                                const awalP = ((studentStatusReport.awalBulanLaluWni.agama as any)[rel]?.P || 0) + ((studentStatusReport.awalBulanLaluWna.agama as any)[rel]?.P || 0);
                                const keluarL = ((studentStatusReport.keluarBulanIniWni.agama as any)[rel]?.L || 0) + ((studentStatusReport.keluarBulanIniWna.agama as any)[rel]?.L || 0);
                                const keluarP = ((studentStatusReport.keluarBulanIniWni.agama as any)[rel]?.P || 0) + ((studentStatusReport.keluarBulanIniWna.agama as any)[rel]?.P || 0);
                                const masukL = ((studentStatusReport.masukBulanIniWni.agama as any)[rel]?.L || 0) + ((studentStatusReport.masukBulanIniWna.agama as any)[rel]?.L || 0);
                                const masukP = ((studentStatusReport.masukBulanIniWni.agama as any)[rel]?.P || 0) + ((studentStatusReport.masukBulanIniWna.agama as any)[rel]?.P || 0);

                                const akhirL = Math.max(0, awalL - keluarL + masukL);
                                const akhirP = Math.max(0, awalP - keluarP + masukP);

                                return (
                                  <React.Fragment key={rel}>
                                    <td className="py-2.5 px-1 text-center font-mono border-l border-indigo-100 bg-indigo-50">{akhirL}</td>
                                    <td className="py-2.5 px-1 text-center font-mono bg-indigo-50">{akhirP}</td>
                                  </React.Fragment>
                                );
                              })}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Subsection Content: Absen Siswa */}
                  {siswaSubSection === 'absen_siswa' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 bg-white">
                        <h5 className="text-[11px] font-black text-slate-700 uppercase tracking-wide mb-2">KETIDAKHADIRAN MURID DALAM SATU BULAN</h5>
                        <div className="overflow-x-auto rounded-lg border border-slate-200">
                          <table className="w-full text-left border-collapse text-[10px]">
                            <thead>
                              <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[9px] text-center">
                                <th className="py-2 px-3 text-left">ALASAN ABSEN</th>
                                {currentKelasKeys.map(kelas => (
                                  <th key={kelas} className="py-2 px-2 border-l border-slate-200">KELAS {kelas}</th>
                                ))}
                                <th className="py-2 px-2 border-l border-slate-200 bg-slate-50 font-black">JUMLAH</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-center font-bold">
                              {['sakit', 'izin', 'alfa'].map(type => {
                                const values = studentStatusReport.ketidakhadiran[type as 'sakit' | 'izin' | 'alfa'] || {};
                                const sum = Object.values(values).reduce((a: any, b: any) => (Number(a) || 0) + (Number(b) || 0), 0);
                                return (
                                  <tr key={type} className="hover:bg-slate-50/50">
                                    <td className="py-2.5 px-3 text-left font-black text-slate-700 uppercase">{type}</td>
                                    {currentKelasKeys.map(kelas => (
                                      <td key={kelas} className="py-1 px-1 border-l border-slate-100">
                                        <input
                                          type="number"
                                          min={0}
                                          value={values[kelas] || 0}
                                          onChange={(e) => updateStudentAbsence(type as any, kelas, parseInt(e.target.value) || 0)}
                                          className="w-12 text-center bg-slate-50 border border-slate-200 rounded p-1 font-mono focus:bg-white"
                                        />
                                      </td>
                                    ))}
                                    <td className="py-2.5 px-2 border-l border-slate-200 bg-slate-50 font-mono text-indigo-900 font-black">{sum}</td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Subsection Content: Detail Kelas (Ages and Religion breakdown) */}
                  {siswaSubSection === 'detail_kelas' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 bg-white">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-3">
                          <h5 className="text-[11px] font-black text-slate-700 uppercase tracking-wide">RINCIAN DETAIL UMUR & AGAMA PER KELAS</h5>
                          <div className="flex flex-wrap gap-1">
                            {currentKelasKeys.map(kelas => (
                              <button
                                key={kelas}
                                type="button"
                                onClick={() => setSelectedClassDetailTab(kelas)}
                                className={`px-2.5 py-1 text-[10px] font-black rounded border transition-all ${
                                  selectedClassDetailTab === kelas
                                    ? 'bg-indigo-900 text-white border-indigo-900'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                Kls {kelas}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Editing detail for currently selected class */}
                        {studentStatusReport.classDetails[selectedClassDetailTab] && (
                          <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-4">
                            <div className="border-b border-slate-100 pb-1.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                              <span className="text-xs font-black uppercase text-indigo-900">Mengedit Rincian Kelas {selectedClassDetailTab}</span>
                              <span className="text-[10px] font-medium text-slate-400">Pastikan total rincian ini sinkron dengan data mutasi di tab pertama!</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Ages editor */}
                              <div className="space-y-2">
                                <h6 className="text-[10px] font-black text-slate-500 uppercase tracking-wider border-b pb-1">Distribusi Umur Murid Kelas {selectedClassDetailTab}</h6>
                                <div className="grid grid-cols-2 gap-2">
                                  {currentAgeKeys.map(age => (
                                    <div key={age} className="flex items-center justify-between bg-slate-50 rounded px-2.5 py-1 text-[10px]">
                                      <span className="font-bold text-slate-600">{age} Tahun</span>
                                      <input
                                        type="number"
                                        min={0}
                                        value={studentStatusReport.classDetails[selectedClassDetailTab].ages[age] || 0}
                                        onChange={(e) => updateClassDetailField(selectedClassDetailTab, 'ages', age, null, parseInt(e.target.value) || 0)}
                                        className="w-10 text-center bg-white border border-slate-200 rounded py-0.5 font-mono font-bold"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Religion editor */}
                              <div className="space-y-2">
                                <h6 className="text-[10px] font-black text-slate-500 uppercase tracking-wider border-b pb-1">Distribusi Agama Murid Kelas {selectedClassDetailTab}</h6>
                                <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                                  {["islam", "kristen", "katholik", "hindu", "budha", "lainnya"].map(rel => (
                                    <div key={rel} className="flex items-center justify-between bg-slate-50 rounded px-2.5 py-1.5 text-[10px]">
                                      <span className="font-bold text-slate-700 uppercase">{rel}</span>
                                      <div className="flex items-center space-x-2">
                                        <div className="flex items-center space-x-1">
                                          <span className="text-[9px] text-slate-400 font-extrabold">L:</span>
                                          <input
                                            type="number"
                                            min={0}
                                            value={(studentStatusReport.classDetails[selectedClassDetailTab].agama as any)[rel]?.L || 0}
                                            onChange={(e) => updateClassDetailField(selectedClassDetailTab, 'agama', rel, 'L', parseInt(e.target.value) || 0)}
                                            className="w-8 text-center bg-white border border-slate-200 rounded py-0.5 font-mono font-bold"
                                          />
                                        </div>
                                        <div className="flex items-center space-x-1">
                                          <span className="text-[9px] text-slate-400 font-extrabold">P:</span>
                                          <input
                                            type="number"
                                            min={0}
                                            value={(studentStatusReport.classDetails[selectedClassDetailTab].agama as any)[rel]?.P || 0}
                                            onChange={(e) => updateClassDetailField(selectedClassDetailTab, 'agama', rel, 'P', parseInt(e.target.value) || 0)}
                                            className="w-8 text-center bg-white border border-slate-200 rounded py-0.5 font-mono font-bold"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Warning validation checks */}
                  {(() => {
                    let totalJenjang = 0;
                    let totalUmur = 0;
                    let totalAgama = 0;
                    
                    currentKelasKeys.forEach(k => {
                      const awalL = (studentStatusReport.awalBulanLaluWni.jenjang[k]?.L || 0) + (studentStatusReport.awalBulanLaluWna.jenjang[k]?.L || 0);
                      const awalP = (studentStatusReport.awalBulanLaluWni.jenjang[k]?.P || 0) + (studentStatusReport.awalBulanLaluWna.jenjang[k]?.P || 0);
                      const keluarL = (studentStatusReport.keluarBulanIniWni.jenjang[k]?.L || 0) + (studentStatusReport.keluarBulanIniWna.jenjang[k]?.L || 0);
                      const keluarP = (studentStatusReport.keluarBulanIniWni.jenjang[k]?.P || 0) + (studentStatusReport.keluarBulanIniWna.jenjang[k]?.P || 0);
                      const masukL = (studentStatusReport.masukBulanIniWni.jenjang[k]?.L || 0) + (studentStatusReport.masukBulanIniWna.jenjang[k]?.L || 0);
                      const masukP = (studentStatusReport.masukBulanIniWni.jenjang[k]?.P || 0) + (studentStatusReport.masukBulanIniWna.jenjang[k]?.P || 0);

                      totalJenjang += Math.max(0, awalL - keluarL + masukL) + Math.max(0, awalP - keluarP + masukP);
                    });

                    currentAgeKeys.forEach(u => {
                      const awal = (studentStatusReport.awalBulanLaluWni.umur[u] || 0) + (studentStatusReport.awalBulanLaluWna.umur[u] || 0);
                      const keluar = (studentStatusReport.keluarBulanIniWni.umur[u] || 0) + (studentStatusReport.keluarBulanIniWna.umur[u] || 0);
                      const masuk = (studentStatusReport.masukBulanIniWni.umur[u] || 0) + (studentStatusReport.masukBulanIniWna.umur[u] || 0);
                      totalUmur += Math.max(0, awal - keluar + masuk);
                    });

                    ["islam", "kristen", "katholik", "hindu", "budha", "lainnya"].forEach(rel => {
                      const awalL = ((studentStatusReport.awalBulanLaluWni.agama as any)[rel]?.L || 0) + ((studentStatusReport.awalBulanLaluWna.agama as any)[rel]?.L || 0);
                      const awalP = ((studentStatusReport.awalBulanLaluWni.agama as any)[rel]?.P || 0) + ((studentStatusReport.awalBulanLaluWna.agama as any)[rel]?.P || 0);
                      const keluarL = ((studentStatusReport.keluarBulanIniWni.agama as any)[rel]?.L || 0) + ((studentStatusReport.keluarBulanIniWna.agama as any)[rel]?.L || 0);
                      const keluarP = ((studentStatusReport.keluarBulanIniWni.agama as any)[rel]?.P || 0) + ((studentStatusReport.keluarBulanIniWna.agama as any)[rel]?.P || 0);
                      const masukL = ((studentStatusReport.masukBulanIniWni.agama as any)[rel]?.L || 0) + ((studentStatusReport.masukBulanIniWna.agama as any)[rel]?.L || 0);
                      const masukP = ((studentStatusReport.masukBulanIniWni.agama as any)[rel]?.P || 0) + ((studentStatusReport.masukBulanIniWna.agama as any)[rel]?.P || 0);

                      totalAgama += Math.max(0, awalL - keluarL + masukL) + Math.max(0, awalP - keluarP + masukP);
                    });

                    const isDiscrepancy = totalJenjang !== totalUmur || totalJenjang !== totalAgama;

                    if (isDiscrepancy) {
                      return (
                        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-3.5 flex items-start space-x-2 text-[11px] font-bold">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="uppercase">Sinkronisasi Jumlah Murid Belum Cocok</p>
                            <p className="text-[10px] font-medium leading-relaxed text-amber-700 mt-1">
                              Saat ini terdapat perbedaan hitungan: <br/>
                              • Berdasarkan Kelas: <strong className="font-mono text-indigo-900">{totalJenjang} siswa</strong> <br/>
                              • Berdasarkan Umur: <strong className="font-mono text-indigo-900">{totalUmur} siswa</strong> <br/>
                              • Berdasarkan Agama: <strong className="font-mono text-indigo-900">{totalAgama} siswa</strong> <br/>
                              Silakan sesuaikan data angka-angkanya pada masing-masing tab agar semuanya sinkron.
                            </p>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div className="bg-green-50 border border-green-200 text-green-900 rounded-lg p-3 flex items-center space-x-2 text-[10px] font-bold">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Sempurna: Data jumlah murid ({totalJenjang} siswa) telah sinkron 100% berdasarkan Kelas, Umur, dan Agama!</span>
                      </div>
                    );
                  })()}

                  {/* Steps navigations */}
                  <div className="flex justify-between border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveFormStep('pendidik')}
                      className="border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-lg"
                    >
                      ← Kembali (Format 1)
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveFormStep('sarpras')}
                      className="bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-lg flex items-center space-x-2 shadow-sm transition-all"
                    >
                      <span>Lanjut ke Sarpras (Format 3) →</span>
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* STEP 3: KEADAAN SARANA PRASARANA (FORMAT 3) */}
            {activeFormStep === 'sarpras' && formSarprasReport && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-2">
                  <h4 className="text-xs font-black text-indigo-900 uppercase tracking-wider flex items-center">
                    <span className="bg-indigo-100 text-indigo-950 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black mr-2">III</span>
                    {session.schoolLevel === 'PAUD' ? 'FORMAT 3A. DATA SARANA DAN PRASARANA PAUD' : session.schoolLevel === 'SD' ? 'FORMAT 3B. DATA SARANA DAN PRASARANA SD' : 'FORMAT 3C. DATA SARANA DAN PRASARANA SMP'}
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Isi inventaris sarana dan prasarana yang dimiliki lembaga secara lengkap dan riil sesuai kondisi di lapangan.
                  </p>
                </div>

                {session.schoolLevel === 'PAUD' && formSarprasReport.paud && (
                  <div className="space-y-6">
                    {/* Luas Tanah & Bangunan */}
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                      <h5 className="text-[10px] font-black text-indigo-950 uppercase tracking-wider flex items-center">
                        <Building2 className="w-4 h-4 mr-1 text-indigo-600" />
                        1. Informasi Tanah & Bangunan Lembaga
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Luas Tanah (m²)</label>
                          <input
                            type="number"
                            value={formSarprasReport.paud.luasTanah}
                            onChange={(e) => updateFormSarprasPaudField('tanah_umum', 'luasTanah', parseInt(e.target.value) || 0)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 font-mono font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Luas Bangunan (m²)</label>
                          <input
                            type="number"
                            value={formSarprasReport.paud.luasBangunan}
                            onChange={(e) => updateFormSarprasPaudField('tanah_umum', 'luasBangunan', parseInt(e.target.value) || 0)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 font-mono font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Jumlah Ruangan / Lokal</label>
                          <input
                            type="number"
                            value={formSarprasReport.paud.jumlahRuangan}
                            onChange={(e) => updateFormSarprasPaudField('tanah_umum', 'jumlahRuangan', parseInt(e.target.value) || 0)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 font-mono font-bold"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Jenis Ruang */}
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                      <h5 className="text-[10px] font-black text-indigo-950 uppercase tracking-wider flex items-center">
                        <ClipboardList className="w-4 h-4 mr-1 text-indigo-600" />
                        2. Jenis Ruang Yang Ada (Unit)
                      </h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {Object.keys(formSarprasReport.paud.jenisRuang).map((key) => {
                          if (key === 'lainnya') return null;
                          const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                          return (
                            <div key={key} className="space-y-1">
                              <label className="text-[9px] font-bold text-slate-500">{label}</label>
                              <input
                                type="number"
                                value={(formSarprasReport.paud?.jenisRuang as any)[key]}
                                onChange={(e) => updateFormSarprasPaudField('jenisRuang', key, parseInt(e.target.value) || 0)}
                                className="w-full bg-white border border-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-mono"
                              />
                            </div>
                          );
                        })}
                        <div className="space-y-1 col-span-2">
                          <label className="text-[9px] font-bold text-slate-500">Lainnya (Keterangan)</label>
                          <input
                            type="text"
                            value={formSarprasReport.paud.jenisRuang.lainnya}
                            onChange={(e) => updateFormSarprasPaudField('jenisRuang', 'lainnya', e.target.value)}
                            placeholder="Contoh: R. Mandi Bola, dsb."
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Perabotan & Alat Main */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      {/* Perabotan */}
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                        <h5 className="text-[10px] font-black text-indigo-950 uppercase tracking-wider">3. Perabotan Lembaga</h5>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                          {Object.keys(formSarprasReport.paud.perabotan).map((key) => {
                            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                            return (
                              <div key={key} className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                                <span className="text-[10px] font-semibold text-slate-600 leading-tight">{label}</span>
                                <input
                                  type="number"
                                  value={(formSarprasReport.paud?.perabotan as any)[key]}
                                  onChange={(e) => updateFormSarprasPaudField('perabotan', key, parseInt(e.target.value) || 0)}
                                  className="w-16 bg-white border border-slate-200 text-xs rounded px-2 py-0.5 text-right font-mono"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Alat Main Luar */}
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                        <h5 className="text-[10px] font-black text-indigo-950 uppercase tracking-wider">4. Alat Permainan Luar Ruang</h5>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                          {Object.keys(formSarprasReport.paud.alatMainLuar).map((key) => {
                            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                            return (
                              <div key={key} className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                                <span className="text-[10px] font-semibold text-slate-600 leading-tight">{label}</span>
                                <input
                                  type="number"
                                  value={(formSarprasReport.paud?.alatMainLuar as any)[key]}
                                  onChange={(e) => updateFormSarprasPaudField('alatMainLuar', key, parseInt(e.target.value) || 0)}
                                  className="w-16 bg-white border border-slate-200 text-xs rounded px-2 py-0.5 text-right font-mono"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Alat Main Dalam */}
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                        <h5 className="text-[10px] font-black text-indigo-950 uppercase tracking-wider">5. Alat Permainan Dalam Ruang</h5>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                          {Object.keys(formSarprasReport.paud.alatMainDalam).map((key) => {
                            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                            return (
                              <div key={key} className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                                <span className="text-[10px] font-semibold text-slate-600 leading-tight">{label}</span>
                                <input
                                  type="number"
                                  value={(formSarprasReport.paud?.alatMainDalam as any)[key]}
                                  onChange={(e) => updateFormSarprasPaudField('alatMainDalam', key, parseInt(e.target.value) || 0)}
                                  className="w-16 bg-white border border-slate-200 text-xs rounded px-2 py-0.5 text-right font-mono"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {session.schoolLevel !== 'PAUD' && formSarprasReport.sdSmp && (
                  <div className="space-y-6">
                    {/* Tanah & Status */}
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                      <h5 className="text-[10px] font-black text-indigo-950 uppercase tracking-wider flex items-center">
                        <Building2 className="w-4 h-4 mr-1 text-indigo-600" />
                        1. Informasi Kepemilikan & Luas Tanah (m²)
                      </h5>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Status Tanah</label>
                          <input
                            type="text"
                            value={formSarprasReport.sdSmp.tanah.statusTanah}
                            onChange={(e) => updateFormSarprasSdSmpTanah('statusTanah', e.target.value)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-indigo-500 font-semibold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Luas Tanah</label>
                          <input
                            type="number"
                            value={formSarprasReport.sdSmp.tanah.luasTanah}
                            onChange={(e) => updateFormSarprasSdSmpTanah('luasTanah', parseInt(e.target.value) || 0)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-indigo-500 font-mono font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Luas Bangunan</label>
                          <input
                            type="number"
                            value={formSarprasReport.sdSmp.tanah.luasBangunan}
                            onChange={(e) => updateFormSarprasSdSmpTanah('luasBangunan', parseInt(e.target.value) || 0)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-indigo-500 font-mono font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Luas Pekarangan</label>
                          <input
                            type="number"
                            value={formSarprasReport.sdSmp.tanah.luasPekarangan}
                            onChange={(e) => updateFormSarprasSdSmpTanah('luasPekarangan', parseInt(e.target.value) || 0)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-indigo-500 font-mono font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">Luas Kebun</label>
                          <input
                            type="number"
                            value={formSarprasReport.sdSmp.tanah.luasKebunSekolah}
                            onChange={(e) => updateFormSarprasSdSmpTanah('luasKebunSekolah', parseInt(e.target.value) || 0)}
                            className="w-full bg-white border border-slate-200 text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-indigo-500 font-mono font-bold"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Rooms Table */}
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                      <h5 className="text-[10px] font-black text-indigo-950 uppercase tracking-wider flex items-center">
                        <ClipboardList className="w-4 h-4 mr-1 text-indigo-600" />
                        2. Rekapitulasi Kondisi Kerusakan Ruangan / Sarana
                      </h5>
                      <div className="overflow-x-auto max-h-[350px] border border-slate-200 rounded-lg bg-white">
                        <table className="w-full text-left border-collapse text-[11px]">
                          <thead>
                            <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[9px] tracking-wider sticky top-0 z-10 shadow-sm">
                              <th className="py-2.5 px-3 w-12 text-center">No</th>
                              <th className="py-2.5 px-3">Nama Ruang / Sarpras</th>
                              <th className="py-2.5 px-3 text-center w-24">Baik (B)</th>
                              <th className="py-2.5 px-3 text-center w-24">Rusak Ringan (R.R)</th>
                              <th className="py-2.5 px-3 text-center w-24">Rusak Berat (R.B)</th>
                              <th className="py-2.5 px-3 text-center w-24 bg-slate-50">Jumlah (JML)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {Object.keys(formSarprasReport.sdSmp.rooms).map((roomName, idx) => {
                              const room = formSarprasReport.sdSmp!.rooms[roomName];
                              const total = room.baik + room.rusakRingan + room.rusakBerat;
                              return (
                                <tr key={roomName} className="hover:bg-slate-50/40 transition-colors">
                                  <td className="py-1 px-3 text-center font-bold text-slate-400">{idx + 1}</td>
                                  <td className="py-1 px-3 font-extrabold text-slate-700 uppercase">{roomName}</td>
                                  <td className="py-1 px-3 text-center">
                                    <input
                                      type="number"
                                      value={room.baik}
                                      onChange={(e) => updateFormSarprasSdSmpRoom(roomName, 'baik', parseInt(e.target.value) || 0)}
                                      className="w-16 bg-white border border-slate-200 rounded text-center py-1 font-mono text-xs text-green-700 font-bold"
                                    />
                                  </td>
                                  <td className="py-1 px-3 text-center">
                                    <input
                                      type="number"
                                      value={room.rusakRingan}
                                      onChange={(e) => updateFormSarprasSdSmpRoom(roomName, 'rusakRingan', parseInt(e.target.value) || 0)}
                                      className="w-16 bg-white border border-slate-200 rounded text-center py-1 font-mono text-xs text-amber-600 font-bold"
                                    />
                                  </td>
                                  <td className="py-1 px-3 text-center">
                                    <input
                                      type="number"
                                      value={room.rusakBerat}
                                      onChange={(e) => updateFormSarprasSdSmpRoom(roomName, 'rusakBerat', parseInt(e.target.value) || 0)}
                                      className="w-16 bg-white border border-slate-200 rounded text-center py-1 font-mono text-xs text-red-600 font-bold"
                                    />
                                  </td>
                                  <td className="py-1 px-3 text-center bg-slate-50 font-mono font-black text-indigo-950 text-xs">
                                    {total}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Steps navigations */}
                <div className="flex justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveFormStep('siswa')}
                    className="border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-lg"
                  >
                    ← Kembali (Format 2)
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveFormStep('operasional')}
                    className="bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-lg flex items-center space-x-2 shadow-sm transition-all"
                  >
                    <span>Lanjut ke KBM Operasional →</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: KBM & OPERASIONAL */}
            {activeFormStep === 'operasional' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-2">
                  <h4 className="text-xs font-black text-indigo-900 uppercase tracking-wider flex items-center">
                    <span className="bg-indigo-100 text-indigo-950 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black mr-2">IV</span>
                    REKAP OPERASIONAL & KBM BULAN {formMonth.toUpperCase()} {formYear}
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Kondisi Umum Sarpras</label>
                    <select
                      value={formFacility}
                      onChange={(e) => setFormFacility(e.target.value as 'Baik' | 'Cukup' | 'Kurang')}
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-700 font-bold"
                    >
                      <option value="Baik">Baik (Sangat Layak)</option>
                      <option value="Cukup">Cukup (Layak Pakai)</option>
                      <option value="Kurang">Kurang (Butuh Perbaikan / Rehabilitasi)</option>
                    </select>
                  </div>

                  <div className="space-y-1 md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Kondisi Operasional & KBM Bulan Ini (Ringkasan)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kegiatan PPDB lancar, Pembelajaran kondusif, dsb."
                      value={formOperational}
                      onChange={(e) => setFormOperational(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 text-slate-800 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Hambatan / Kendala Sekolah Bulan Ini</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Pasang air sungai menggenangi lapangan sekolah, sinyal internet lemot, dsb."
                      value={formConstraints}
                      onChange={(e) => setFormConstraints(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Usulan Solusi / Tindakan Darurat Korwil</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Usulan bantuan modem internet, peninggian jalan paving block, dsb."
                      value={formAction}
                      onChange={(e) => setFormAction(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 text-slate-800"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveFormStep('sarpras')}
                    className="border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-black uppercase px-5 py-2.5 rounded-lg"
                  >
                    ← Kembali (Format 3)
                  </button>

                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Yakin ingin mereset isian laporan bulanan ini?')) {
                          setFormOperational('');
                          setFormConstraints('');
                          setFormAction('');
                          setFormStudentM(0);
                          setFormStudentF(0);
                        }
                      }}
                      className="border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-black uppercase px-5 py-2.5 rounded-lg"
                    >
                      Reset Draft
                    </button>

                    <button
                      type="submit"
                      className="bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-black uppercase px-6 py-2.5 rounded-lg flex items-center space-x-2 shadow-sm transition-all"
                    >
                      <Send className="w-4 h-4 text-amber-400 animate-pulse" />
                      <span>Kirim Laporan Resmi ke Korwil</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </form>
      )}

      {/* DETAILED OVERLAY MODAL: READ EXCELLENT REPORTS FROM THE ARCHIVE */}
      <AnimatePresence>
        {selectedReport && !showPrintPreview && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in no-print">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col justify-between"
            >
              <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500">
                <div className="flex items-center space-x-2">
                  <ClipboardList className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider">Detail Laporan Bulanan Sekolah</h3>
                    <p className="text-[9px] text-slate-300">{selectedReport.schoolName} ({selectedReport.level}) - {selectedReport.month} {selectedReport.year}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedReport(null)} className="text-slate-300 hover:text-white p-1 rounded">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto flex-1">
                {/* Visual statistics cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 text-center">
                    <span className="text-[9px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">Murid Laki-Laki (L)</span>
                    <span className="text-base font-black text-slate-800 font-mono">{selectedReport.studentCountMale} Murid</span>
                  </div>

                  <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 text-center">
                    <span className="text-[9px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">Murid Perempuan (P)</span>
                    <span className="text-base font-black text-slate-800 font-mono">{selectedReport.studentCountFemale} Murid</span>
                  </div>

                  <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 text-center col-span-2">
                    <span className="text-[9px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">Total Pendidik & Pegawai</span>
                    <span className="text-base font-black text-slate-800 font-mono">{selectedReport.teacherCount} Orang Terdaftar</span>
                  </div>
                </div>

                {/* Main section: Format 1, Format 2, Format 3, Format 4 buttons */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <h5 className="text-xs font-black text-amber-950 uppercase tracking-wide flex items-center">
                        <FileText className="w-4 h-4 mr-1 text-amber-600" />
                        FORMAT 1: GURU & PEGAWAI
                      </h5>
                      <p className="text-[10px] text-amber-900 leading-relaxed">
                        Laporan resmi bulanan guru, pegawai, masa kerja, jam mengajar (JJM), dan matriks ringkasan.
                      </p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setPrintFormatType('format_1');
                        setShowPrintPreview(true);
                      }}
                      className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-[10px] font-black uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center space-x-1.5 shadow-sm transition-colors w-full"
                    >
                      <Printer className="w-3.5 h-3.5 text-indigo-950" />
                      <span>LIHAT & CETAK FORMAT 1</span>
                    </button>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <h5 className="text-xs font-black text-emerald-950 uppercase tracking-wide flex items-center">
                        <Users className="w-4 h-4 mr-1 text-emerald-600" />
                        FORMAT 2: KEADAAN MUTASI SISWA
                      </h5>
                      <p className="text-[10px] text-emerald-900 leading-relaxed">
                        Laporan bulanan siswa berdasarkan jenjang kelas, sebaran umur, keragaman agama, dan tingkat ketidakhadiran.
                      </p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setPrintFormatType('format_2');
                        setShowPrintPreview(true);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center space-x-1.5 shadow-sm transition-colors w-full"
                    >
                      <Printer className="w-3.5 h-3.5 text-white" />
                      <span>LIHAT & CETAK FORMAT 2</span>
                    </button>
                  </div>

                  <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <h5 className="text-xs font-black text-sky-950 uppercase tracking-wide flex items-center">
                        <ClipboardList className="w-4 h-4 mr-1 text-sky-600" />
                        FORMAT 3: SARANA & PRASARANA
                      </h5>
                      <p className="text-[10px] text-sky-900 leading-relaxed">
                        Laporan bulanan sarana dan prasarana (Tanah, Bangunan, dan inventaris perabotan / kelengkapan ruang).
                      </p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setPrintFormatType('format_3');
                        setShowPrintPreview(true);
                      }}
                      className="bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-black uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center space-x-1.5 shadow-sm transition-colors w-full"
                    >
                      <Printer className="w-3.5 h-3.5 text-white" />
                      <span>LIHAT & CETAK FORMAT 3</span>
                    </button>
                  </div>

                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <h5 className="text-xs font-black text-rose-950 uppercase tracking-wide flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-rose-600" />
                        FORMAT 4: DAFTAR HADIR
                      </h5>
                      <p className="text-[10px] text-rose-900 leading-relaxed">
                        Daftar hadir dan absensi bulanan guru dan tenaga kependidikan lengkap dengan rekapitulasi kehadiran resmi.
                      </p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setPrintFormatType('format_4');
                        setShowPrintPreview(true);
                      }}
                      className="bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-black uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center space-x-1.5 shadow-sm transition-colors w-full"
                    >
                      <Printer className="w-3.5 h-3.5 text-white" />
                      <span>LIHAT & CETAK FORMAT 4</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Attendance recap card */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Rekap Kehadiran Guru</span>
                      <span className="text-base font-black text-slate-800 font-mono">{selectedReport.teacherAttendanceRecap}% Kehadiran</span>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>

                  {/* Facilities status card */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Kondisi Sarana Prasarana</span>
                      <span className={`text-base font-black font-mono uppercase ${
                        selectedReport.facilityStatus === 'Baik' 
                          ? 'text-green-600' 
                          : selectedReport.facilityStatus === 'Cukup' 
                            ? 'text-amber-500' 
                            : 'text-red-600'
                      }`}>{selectedReport.facilityStatus}</span>
                    </div>
                    <AlertTriangle className={`w-5 h-5 ${
                      selectedReport.facilityStatus === 'Baik' 
                        ? 'text-green-500' 
                        : selectedReport.facilityStatus === 'Cukup' 
                          ? 'text-amber-500' 
                          : 'text-red-500'
                    }`} />
                  </div>
                </div>

                {/* Text logs */}
                <div className="space-y-4">
                  <div>
                    <h6 className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Keadaan Operasional & KBM:</h6>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-slate-700 text-xs leading-relaxed whitespace-pre-line">
                      {selectedReport.operationalStatus}
                    </div>
                  </div>

                  <div>
                    <h6 className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1 flex items-center">
                      <AlertTriangle className="w-3.5 h-3.5 mr-1 text-amber-500" />
                      Hambatan / Masalah:
                    </h6>
                    <div className="bg-amber-50/10 p-3 rounded-lg border border-amber-100 text-slate-700 text-xs leading-relaxed whitespace-pre-line">
                      {selectedReport.constraints}
                    </div>
                  </div>

                  <div>
                    <h6 className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Usulan Solusi / Permohonan Bantuan Korwil:</h6>
                    <div className="bg-indigo-50/20 p-3 rounded-lg border border-indigo-100 text-slate-700 text-xs leading-relaxed whitespace-pre-line">
                      {selectedReport.actionRequired}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border-t border-slate-100 p-4 flex items-center justify-between text-xs text-slate-400">
                <span>Pengirim: <strong className="text-slate-600 font-bold">{selectedReport.submittedBy}</strong> (pada: {selectedReport.submittedAt})</span>
                <div className="flex space-x-2">
                  {isKorwil && (
                    <button
                      onClick={() => {
                        alert(`Laporan ${selectedReport.schoolName} telah disetujui, divalidasi, dan di-arsipkan oleh Korwil.`);
                        setSelectedReport(null);
                      }}
                      className="bg-green-600 hover:bg-green-700 text-white text-xs font-black uppercase px-4.5 py-2 rounded-lg flex items-center shadow-sm"
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Validasi & Setujui
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedReport(null)}
                    className="bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-black uppercase px-4 py-2 rounded-lg transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FULLSCREEN PRINT PREVIEW MODAL - THE ACTUAL ORANGE "DAFTAR KEADAAN GURU / PEGAWAI (FORMAT 1)" SHEET */}
      <AnimatePresence>
        {selectedReport && showPrintPreview && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col z-50 overflow-y-auto animate-fade-in print:bg-white print:p-0 print:m-0" id="print-area-wrapper">
            
            {/* Header toolbar - hidden when printing */}
            <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500 no-print sticky top-0 z-10">
              <div className="flex items-center space-x-2">
                <Printer className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    {printFormatType === 'format_1' 
                      ? 'Pratinjau Cetak Format 1 (Daftar Keadaan Guru & Pegawai)' 
                      : printFormatType === 'format_2'
                        ? 'Pratinjau Cetak Format 2 (Daftar Keadaan Mutasi Siswa)'
                        : printFormatType === 'format_3'
                          ? 'Pratinjau Cetak Format 3 (Data Sarana & Prasarana)'
                          : 'Pratinjau Cetak Format 4 (Daftar Hadir / Absensi Pegawai)'}
                  </h3>
                  <p className="text-[9px] text-slate-300">
                    {printFormatType === 'format_1'
                      ? 'Gunakan tombol cetak untuk menyimpan sebagai PDF atau langsung mencetak ke kertas landscape.'
                      : printFormatType === 'format_2'
                        ? 'Laporan resmi keadaan mutasi siswa berdasarkan rombel, umur, agama, dan tingkat absensi.'
                        : printFormatType === 'format_3'
                          ? 'Laporan sarana prasarana sekolah.'
                          : 'Daftar hadir guru dan tenaga kependidikan resmi dengan sebaran tanggal kerja.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrint}
                  className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase tracking-wider px-4 py-2 rounded-lg flex items-center space-x-1 shadow transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>CETAK SEKARANG</span>
                </button>
                <button 
                  onClick={() => setShowPrintPreview(false)} 
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase px-3.5 py-2 rounded-lg flex items-center transition-colors"
                >
                  <X className="w-4 h-4 mr-1" />
                  <span>KEMBALI</span>
                </button>
              </div>
            </div>

            {/* Printable Area styled exact to original Government Sheet */}
            <div className="flex-1 bg-slate-800/20 p-8 flex items-start justify-center print:bg-white print:p-0 print:m-0">
              <div 
                id="print-sheet"
                className="w-full max-w-[297mm] bg-[#ffecd2] text-black p-8 shadow-2xl rounded-sm border-2 border-black font-sans leading-tight relative print:shadow-none print:rounded-none print:border-black"
                style={{ minHeight: '210mm' }}
              >
                {printFormatType === 'format_2' ? (
                  // FORMAT 2: DAFTAR KEADAAN DAN MUTASI SISWA (Official Government Form)
                  <>
                    <div className="text-center space-y-1 mb-6">
                      <h1 className="text-base font-black uppercase tracking-wide">DAFTAR MUTASI / KEADAAN SISWA (FORMAT 2)</h1>
                      <h2 className="text-xs font-black uppercase tracking-wide">BULAN {selectedReport.month.toUpperCase()} TAHUN {selectedReport.year}</h2>
                      <div className="h-0.5 bg-black w-full my-1"></div>
                      <div className="h-[1px] bg-black w-full"></div>
                    </div>

                    {/* School meta detail boxes - Double columns */}
                    <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase mb-4 border border-black p-3 bg-white/40">
                      <div className="space-y-1.5">
                        <div className="flex">
                          <span className="w-32">NAMA SEKOLAH</span>
                          <span className="mr-2">:</span>
                          <span className="font-extrabold text-slate-900">{selectedReport.schoolName}</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">NPSN / NSS</span>
                          <span className="mr-2">:</span>
                          <span className="font-mono">{SCHOOL_NPSN[selectedReport.schoolName] || '10605000'}</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">KECAMATAN</span>
                          <span className="mr-2">:</span>
                          <span>LALAN</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex">
                          <span className="w-32">KABUPATEN</span>
                          <span className="mr-2">:</span>
                          <span>MUSI BANYUASIN</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">TAHUN PELAJARAN</span>
                          <span className="mr-2">:</span>
                          <span className="font-mono">2026/2027</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">GOLONGAN DATA</span>
                          <span className="mr-2">:</span>
                          <span>L: {selectedReport.studentCountMale}, P: {selectedReport.studentCountFemale} (TOTAL: {selectedReport.studentCountMale + selectedReport.studentCountFemale} SISWA)</span>
                        </div>
                      </div>
                    </div>

                    {/* Format 2 Main Table */}
                    <div className="overflow-x-auto mb-5">
                      <table className="w-full text-left border-collapse border border-black text-[9px]">
                        <thead>
                          <tr className="bg-white/50 border-b border-black font-extrabold text-center uppercase">
                            <th className="border border-black py-1.5 px-1 w-8" rowSpan={2}>NO</th>
                            <th className="border border-black py-1.5 px-1 text-left" rowSpan={2}>KELAS / ROMBEL</th>
                            <th className="border border-black py-1 px-1" colSpan={3}>KEADAAN AWAL BULAN LALU (WNI+WNA)</th>
                            <th className="border border-black py-1 px-1 text-emerald-800" colSpan={3}>MUTASI MASUK BULAN INI</th>
                            <th className="border border-black py-1 px-1 text-red-700" colSpan={3}>MUTASI KELUAR BULAN INI</th>
                            <th className="border border-black py-1 px-1 bg-white/20" colSpan={3}>KEADAAN AKHIR BULAN INI (WNI+WNA)</th>
                          </tr>
                          <tr className="bg-white/30 border-b border-black font-extrabold text-center uppercase text-[7.5px]">
                            <th className="border border-black py-1 px-1 w-10">L</th>
                            <th className="border border-black py-1 px-1 w-10">P</th>
                            <th className="border border-black py-1 px-1 w-12 bg-white/20">JML</th>
                            <th className="border border-black py-1 px-1 w-10 text-emerald-700">L</th>
                            <th className="border border-black py-1 px-1 w-10 text-emerald-700">P</th>
                            <th className="border border-black py-1 px-1 w-12 bg-white/20 text-emerald-800">JML</th>
                            <th className="border border-black py-1 px-1 w-10 text-red-600">L</th>
                            <th className="border border-black py-1 px-1 w-10 text-red-600">P</th>
                            <th className="border border-black py-1 px-1 w-12 bg-white/20 text-red-700">JML</th>
                            <th className="border border-black py-1 px-1 w-10">L</th>
                            <th className="border border-black py-1 px-1 w-10">P</th>
                            <th className="border border-black py-1 px-1 w-12 bg-white/30 font-black">JML</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white/20 text-center font-bold">
                          {(() => {
                            const rep = selectedReport.studentStatusReport || createEmptyStudentStatusReport(selectedReport.schoolName);
                            const classes = getKelasKeysForLevel(selectedReport.level || 'SD');
                            
                            let sumAwalL = 0, sumAwalP = 0, sumAwalTot = 0;
                            let sumMasukL = 0, sumMasukP = 0, sumMasukTot = 0;
                            let sumKeluarL = 0, sumKeluarP = 0, sumKeluarTot = 0;
                            let sumAkhirL = 0, sumAkhirP = 0, sumAkhirTot = 0;

                            const rows = classes.map((k, idx) => {
                              const awalL = (rep.awalBulanLaluWni.jenjang[k]?.L || 0) + (rep.awalBulanLaluWna.jenjang[k]?.L || 0);
                              const awalP = (rep.awalBulanLaluWni.jenjang[k]?.P || 0) + (rep.awalBulanLaluWna.jenjang[k]?.P || 0);
                              const awalTot = awalL + awalP;

                              const masukL = (rep.masukBulanIniWni.jenjang[k]?.L || 0) + (rep.masukBulanIniWna.jenjang[k]?.L || 0);
                              const masukP = (rep.masukBulanIniWni.jenjang[k]?.P || 0) + (rep.masukBulanIniWna.jenjang[k]?.P || 0);
                              const masukTot = masukL + masukP;

                              const keluarL = (rep.keluarBulanIniWni.jenjang[k]?.L || 0) + (rep.keluarBulanIniWna.jenjang[k]?.L || 0);
                              const keluarP = (rep.keluarBulanIniWni.jenjang[k]?.P || 0) + (rep.keluarBulanIniWna.jenjang[k]?.P || 0);
                              const keluarTot = keluarL + keluarP;

                              const akhirL = Math.max(0, awalL + masukL - keluarL);
                              const akhirP = Math.max(0, awalP + masukP - keluarP);
                              const akhirTot = akhirL + akhirP;

                              sumAwalL += awalL; sumAwalP += awalP; sumAwalTot += awalTot;
                              sumMasukL += masukL; sumMasukP += masukP; sumMasukTot += masukTot;
                              sumKeluarL += keluarL; sumKeluarP += keluarP; sumKeluarTot += keluarTot;
                              sumAkhirL += akhirL; sumAkhirP += akhirP; sumAkhirTot += akhirTot;

                              return (
                                <tr key={k} className="border-b border-black">
                                  <td className="border border-black py-1 px-1 font-bold">{idx + 1}</td>
                                  <td className="border border-black py-1 px-2 text-left">KELAS {k}</td>
                                  <td className="border border-black py-1 px-1 font-mono font-medium">{awalL || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono font-medium">{awalP || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono bg-white/20 font-black">{awalTot || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono text-emerald-700 font-medium">{masukL || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono text-emerald-700 font-medium">{masukP || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono bg-white/20 text-emerald-800 font-black">{masukTot || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono text-red-600 font-medium">{keluarL || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono text-red-600 font-medium">{keluarP || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono bg-white/20 text-red-700 font-black">{keluarTot || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono text-indigo-900 font-bold">{akhirL || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono text-indigo-900 font-bold">{akhirP || '-'}</td>
                                  <td className="border border-black py-1 px-1 font-mono bg-white/40 text-indigo-950 font-extrabold">{akhirTot || '-'}</td>
                                </tr>
                              );
                            });

                            return (
                              <>
                                {rows}
                                <tr className="border-b-2 border-black bg-white/30 uppercase font-black text-slate-900">
                                  <td className="border border-black py-1.5 px-1" colSpan={2}>JUMLAH / TOTAL</td>
                                  <td className="border border-black py-1.5 px-1 font-mono">{sumAwalL || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono">{sumAwalP || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono bg-white/20">{sumAwalTot || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono text-emerald-800">{sumMasukL || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono text-emerald-800">{sumMasukP || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono bg-white/20 text-emerald-900">{sumMasukTot || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono text-red-700">{sumKeluarL || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono text-red-700">{sumKeluarP || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono bg-white/20 text-red-800">{sumKeluarTot || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono text-indigo-950">{sumAkhirL || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono text-indigo-950">{sumAkhirP || '-'}</td>
                                  <td className="border border-black py-1.5 px-1 font-mono bg-white/40 text-slate-950 font-black">{sumAkhirTot || '-'}</td>
                                </tr>
                              </>
                            );
                          })()}
                        </tbody>
                      </table>
                    </div>

                    {/* Sebaran Umur, Agama, Absensi - 3 columns side by side */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-[8.5px] uppercase font-bold leading-normal mb-8">
                      {/* A. SEBARAN UMUR */}
                      <div className="border border-black p-2 bg-white/40 space-y-1">
                        <div className="border-b border-black pb-1 mb-1 font-black text-[9px]">
                          A. SEBARAN UMUR SISWA (BULAN INI)
                        </div>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                          {(() => {
                            const rep = selectedReport.studentStatusReport || createEmptyStudentStatusReport(selectedReport.schoolName);
                            const ageKeys = getAgeKeysForLevel(selectedReport.level || 'SD');
                            return ageKeys.map(u => {
                              const awal = (rep.awalBulanLaluWni.umur[u] || 0) + (rep.awalBulanLaluWna.umur[u] || 0);
                              const masuk = (rep.masukBulanIniWni.umur[u] || 0) + (rep.masukBulanIniWna.umur[u] || 0);
                              const keluar = (rep.keluarBulanIniWni.umur[u] || 0) + (rep.keluarBulanIniWna.umur[u] || 0);
                              const akhir = Math.max(0, awal + masuk - keluar);
                              return (
                                <div key={u} className="flex justify-between border-b border-black/10 pb-0.5 font-medium">
                                  <span>UMUR {u} TAHUN</span>
                                  <span className="font-mono font-black">{akhir} ORG</span>
                                </div>
                              );
                            });
                          })()}
                        </div>
                      </div>

                      {/* B. SEBARAN AGAMA */}
                      <div className="border border-black p-2 bg-white/40 space-y-1">
                        <div className="border-b border-black pb-1 mb-1 font-black text-[9px]">
                          B. SEBARAN AGAMA SISWA (BULAN INI)
                        </div>
                        <div className="space-y-0.5">
                          <div className="grid grid-cols-3 border-b border-black text-center font-black pb-0.5 text-[7.5px]">
                            <span className="text-left">AGAMA</span>
                            <span>L</span>
                            <span>P</span>
                          </div>
                          {(() => {
                            const rep = selectedReport.studentStatusReport || createEmptyStudentStatusReport(selectedReport.schoolName);
                            return ["islam", "kristen", "katholik", "hindu", "budha", "lainnya"].map(rel => {
                              const awalL = ((rep.awalBulanLaluWni.agama as any)[rel]?.L || 0) + ((rep.awalBulanLaluWna.agama as any)[rel]?.L || 0);
                              const awalP = ((rep.awalBulanLaluWni.agama as any)[rel]?.P || 0) + ((rep.awalBulanLaluWna.agama as any)[rel]?.P || 0);
                              
                              const masukL = ((rep.masukBulanIniWni.agama as any)[rel]?.L || 0) + ((rep.masukBulanIniWna.agama as any)[rel]?.L || 0);
                              const masukP = ((rep.masukBulanIniWni.agama as any)[rel]?.P || 0) + ((rep.masukBulanIniWna.agama as any)[rel]?.P || 0);
                              
                              const keluarL = ((rep.keluarBulanIniWni.agama as any)[rel]?.L || 0) + ((rep.keluarBulanIniWna.agama as any)[rel]?.L || 0);
                              const keluarP = ((rep.keluarBulanIniWni.agama as any)[rel]?.P || 0) + ((rep.keluarBulanIniWna.agama as any)[rel]?.P || 0);

                              const akhirL = Math.max(0, awalL + masukL - keluarL);
                              const akhirP = Math.max(0, awalP + masukP - keluarP);

                              return (
                                <div key={rel} className="grid grid-cols-3 text-center border-b border-black/10 py-0.5 font-medium">
                                  <span className="text-left uppercase font-bold text-slate-700">{rel}</span>
                                  <span className="font-mono font-bold">{akhirL || '-'}</span>
                                  <span className="font-mono font-bold">{akhirP || '-'}</span>
                                </div>
                              );
                            });
                          })()}
                        </div>
                      </div>

                      {/* C. ABSENSI SISWA */}
                      <div className="border border-black p-2 bg-white/40 space-y-1">
                        <div className="border-b border-black pb-1 mb-1 font-black text-[9px]">
                          C. ABSENSI / KETIDAKHADIRAN SISWA
                        </div>
                        <div className="space-y-0.5">
                          <div className="grid grid-cols-4 border-b border-black text-center font-black pb-0.5 text-[7.5px]">
                            <span className="text-left">KELAS</span>
                            <span className="text-red-700">SAKIT</span>
                            <span className="text-amber-700">IZIN</span>
                            <span className="text-slate-600">ALFA</span>
                          </div>
                          {(() => {
                            const rep = selectedReport.studentStatusReport || createEmptyStudentStatusReport(selectedReport.schoolName);
                            const classes = getKelasKeysForLevel(selectedReport.level || 'SD');
                            return classes.map(k => {
                              const s = rep.ketidakhadiran.sakit[k] || 0;
                              const i = rep.ketidakhadiran.izin[k] || 0;
                              const a = rep.ketidakhadiran.alfa[k] || 0;
                              return (
                                <div key={k} className="grid grid-cols-4 text-center border-b border-black/10 py-0.5 font-bold">
                                  <span className="text-left font-black">KELAS {k}</span>
                                  <span className="font-mono font-medium text-red-600">{s || '-'}</span>
                                  <span className="font-mono font-medium text-amber-600">{i || '-'}</span>
                                  <span className="font-mono font-medium text-slate-500">{a || '-'}</span>
                                </div>
                              );
                            });
                          })()}
                        </div>
                      </div>
                    </div>

                    {/* Signatures block */}
                    <div className="mt-8 flex justify-between items-start text-xs font-bold uppercase pl-8 pr-12">
                      <div className="text-center pt-3.5">
                        <span>Mengetahui,</span>
                        <span className="block mt-1">Pengawas Sekolah Lalan</span>
                        <span className="block h-16"></span>
                        <span className="underline font-black block">H. SYAMSUL BAHRI, S.Pd., M.Si</span>
                        <span className="block text-[10px] font-mono mt-0.5 font-bold">NIP. 196803201990031005</span>
                      </div>

                      <div className="text-center">
                        <span>Lalan, {selectedReport.submittedAt.split(' ')[0]}</span>
                        <span className="block mt-1">KEPALA SEKOLAH</span>
                        <span className="block h-16"></span>
                        <span className="underline font-black block">
                          {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.name || 'WINDRI WAHYUNIASIH'}
                        </span>
                        <span className="block text-[10px] font-mono mt-0.5 font-bold">
                          {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.nip || 'NUPTK. 198302162022032001'}
                        </span>
                      </div>
                    </div>
                  </>
                ) : printFormatType === 'format_3' ? (
                  // FORMAT 3: DATA SARANA DAN PRASARANA (3A PAUD, 3B SD, 3C SMP)
                  (() => {
                    const sarpras = selectedReport.sarprasReport || createEmptySarprasReport(selectedReport.schoolName);
                    const isPaud = selectedReport.level === 'PAUD';
                    const titleText = isPaud 
                      ? 'FORMAT 3A. DATA SARANA DAN PRASARANA PAUD' 
                      : selectedReport.level === 'SD' 
                        ? 'FORMAT 3B. DATA SARANA DAN PRASARANA SD' 
                        : 'FORMAT 3C. DATA SARANA DAN PRASARANA SMP';

                    return (
                      <>
                        <div className="text-center space-y-1 mb-6">
                          <h1 className="text-base font-black uppercase tracking-wide">{titleText}</h1>
                          <h2 className="text-xs font-black uppercase tracking-wide">BULAN {selectedReport.month.toUpperCase()} TAHUN {selectedReport.year}</h2>
                          <div className="h-0.5 bg-black w-full my-1"></div>
                          <div className="h-[1px] bg-black w-full"></div>
                        </div>

                        {/* School meta detail boxes - Double columns */}
                        <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase mb-4 border border-black p-3 bg-white/40">
                          <div className="space-y-1.5">
                            <div className="flex">
                              <span className="w-32">NAMA SEKOLAH</span>
                              <span className="mr-2">:</span>
                              <span className="font-extrabold text-slate-900">{selectedReport.schoolName}</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">NPSN / NSS</span>
                              <span className="mr-2">:</span>
                              <span className="font-mono">{SCHOOL_NPSN[selectedReport.schoolName] || '10605000'}</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">KECAMATAN</span>
                              <span className="mr-2">:</span>
                              <span>LALAN</span>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex">
                              <span className="w-32">KABUPATEN</span>
                              <span className="mr-2">:</span>
                              <span>MUSI BANYUASIN</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">TAHUN PELAJARAN</span>
                              <span className="mr-2">:</span>
                              <span className="font-mono">2026/2027</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">KONDISI SARPRAS</span>
                              <span className="mr-2">:</span>
                              <span>{selectedReport.facilityCondition || 'BAIK'}</span>
                            </div>
                          </div>
                        </div>

                        {isPaud && sarpras.paud ? (
                          /* PAUD DATA DISPLAY */
                          <div className="space-y-4 text-[9px]">
                            {/* Row 1: Informasi Tanah & Ruang */}
                            <div className="grid grid-cols-2 gap-4">
                              <div className="border border-black p-2 bg-white/40 space-y-1">
                                <div className="border-b border-black pb-1 mb-1 font-black text-[9.5px]">
                                  I. DATA KEPEMILIKAN TANAH & GEDUNG
                                </div>
                                <div className="space-y-1 font-bold">
                                  <div className="flex justify-between">
                                    <span>LUAS TANAH</span>
                                    <span className="font-mono">{sarpras.paud.luasTanah} M²</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>LUAS BANGUNAN</span>
                                    <span className="font-mono">{sarpras.paud.luasBangunan} M²</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>JUMLAH RUANGAN (LOKAL)</span>
                                    <span className="font-mono">{sarpras.paud.jumlahRuangan} UNIT</span>
                                  </div>
                                </div>
                              </div>

                              <div className="border border-black p-2 bg-white/40 space-y-1">
                                <div className="border-b border-black pb-1 mb-1 font-black text-[9.5px]">
                                  II. DETAIL JUMLAH DAN JENIS RUANGAN
                                </div>
                                <div className="grid grid-cols-2 gap-x-3 gap-y-1 font-bold">
                                  {Object.entries(sarpras.paud.jenisRuang).map(([key, val]) => {
                                    if (key === 'lainnya') return null;
                                    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                                    return (
                                      <div key={key} className="flex justify-between border-b border-black/10">
                                        <span className="truncate">{label}</span>
                                        <span className="font-mono font-black">{val as number} UNIT</span>
                                      </div>
                                    );
                                  })}
                                  <div className="flex justify-between border-b border-black/10 col-span-2">
                                    <span>LAINNYA / MULTIFUNGSI</span>
                                    <span className="font-extrabold">{sarpras.paud.jenisRuang.lainnya || '-'}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Row 2: Perabotan & APB / APE */}
                            <div className="grid grid-cols-3 gap-3">
                              {/* Perabotan */}
                              <div className="border border-black p-2 bg-white/40 space-y-1">
                                <div className="border-b border-black pb-1 mb-1 font-black text-[9.5px]">
                                  III. REKAP PERABOTAN UTAMA
                                </div>
                                <div className="space-y-1 font-bold">
                                  {Object.entries(sarpras.paud.perabotan).map(([key, val]) => {
                                    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                                    return (
                                      <div key={key} className="flex justify-between border-b border-black/10">
                                        <span className="truncate text-slate-700">{label}</span>
                                        <span className="font-mono">{val as number} UNIT</span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* APE Luar */}
                              <div className="border border-black p-2 bg-white/40 space-y-1">
                                <div className="border-b border-black pb-1 mb-1 font-black text-[9.5px]">
                                  IV. ALAT MAIN LUAR RUANGAN
                                </div>
                                <div className="space-y-1 font-bold">
                                  {Object.entries(sarpras.paud.alatMainLuar).map(([key, val]) => {
                                    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                                    return (
                                      <div key={key} className="flex justify-between border-b border-black/10">
                                        <span className="truncate text-slate-700">{label}</span>
                                        <span className="font-mono">{val as number} UNIT</span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* APE Dalam */}
                              <div className="border border-black p-2 bg-white/40 space-y-1">
                                <div className="border-b border-black pb-1 mb-1 font-black text-[9.5px]">
                                  V. ALAT MAIN DALAM RUANGAN
                                </div>
                                <div className="space-y-1 font-bold">
                                  {Object.entries(sarpras.paud.alatMainDalam).map(([key, val]) => {
                                    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
                                    return (
                                      <div key={key} className="flex justify-between border-b border-black/10">
                                        <span className="truncate text-slate-700">{label}</span>
                                        <span className="font-mono">{val as number} UNIT</span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* SD/SMP DATA DISPLAY */
                          <div className="space-y-4 text-[9px]">
                            {/* Keadaan Tanah */}
                            <div className="border border-black p-2 bg-white/40 space-y-1">
                              <div className="border-b border-black pb-1 mb-1 font-black text-[9.5px]">
                                I. KEADAAN TANAH SEKOLAH
                              </div>
                              <table className="w-full text-center border-collapse border border-black text-[9px]">
                                <thead className="bg-white/50 font-black">
                                  <tr>
                                    <th className="border border-black p-1">STATUS TANAH</th>
                                    <th className="border border-black p-1">LUAS TANAH KESELURUHAN (M²)</th>
                                    <th className="border border-black p-1">LUAS BANGUNAN (M²)</th>
                                    <th className="border border-black p-1">LUAS PEKARANGAN / BERMAIN (M²)</th>
                                    <th className="border border-black p-1">LUAS KEBUN SEKOLAH (M²)</th>
                                  </tr>
                                </thead>
                                <tbody className="bg-white/20 font-bold">
                                  <tr>
                                    <td className="border border-black p-1.5">{sarpras.sdSmp?.tanah.statusTanah || 'HAK MILIK'}</td>
                                    <td className="border border-black p-1.5 font-mono">{sarpras.sdSmp?.tanah.luasTanah || 0}</td>
                                    <td className="border border-black p-1.5 font-mono">{sarpras.sdSmp?.tanah.luasBangunan || 0}</td>
                                    <td className="border border-black p-1.5 font-mono">{sarpras.sdSmp?.tanah.luasPekarangan || 0}</td>
                                    <td className="border border-black p-1.5 font-mono">{sarpras.sdSmp?.tanah.luasKebunSekolah || 0}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>

                            {/* Keadaan Ruang - 27 Rooms Table */}
                            <div className="border border-black p-2 bg-white/40 space-y-1">
                              <div className="border-b border-black pb-1 mb-1 font-black text-[9.5px]">
                                II. REKAPITULASI KONDISI BANGUNAN DAN RUANG
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                {/* Table Left (1-14) */}
                                <table className="w-full text-left border-collapse border border-black text-[8px]">
                                  <thead>
                                    <tr className="bg-white/50 text-center font-black border-b border-black text-[8.5px]">
                                      <th className="border border-black py-1 px-1 w-6">NO</th>
                                      <th className="border border-black py-1 px-1 text-left">NAMA RUANG</th>
                                      <th className="border border-black py-1 px-1 w-10">B</th>
                                      <th className="border border-black py-1 px-1 w-10">R.R</th>
                                      <th className="border border-black py-1 px-1 w-10">R.B</th>
                                      <th className="border border-black py-1 px-1 w-10 bg-slate-100">JML</th>
                                    </tr>
                                  </thead>
                                  <tbody className="bg-white/10 font-bold text-center">
                                    {(Object.entries(sarpras.sdSmp?.rooms || {}) as [string, RoomCondition][]).slice(0, 14).map(([name, r], idx) => {
                                      const total = r.baik + r.rusakRingan + r.rusakBerat;
                                      return (
                                        <tr key={name} className="border-b border-black">
                                          <td className="border border-black py-0.5 px-1">{idx + 1}</td>
                                          <td className="border border-black py-0.5 px-1 text-left uppercase text-[7.5px] font-extrabold truncate">{name}</td>
                                          <td className="border border-black py-0.5 px-1 font-mono">{r.baik || '-'}</td>
                                          <td className="border border-black py-0.5 px-1 font-mono text-amber-700">{r.rusakRingan || '-'}</td>
                                          <td className="border border-black py-0.5 px-1 font-mono text-red-700">{r.rusakBerat || '-'}</td>
                                          <td className="border border-black py-0.5 px-1 bg-slate-50 font-black">{total || '-'}</td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>

                                {/* Table Right (15-27) */}
                                <table className="w-full text-left border-collapse border border-black text-[8px]">
                                  <thead>
                                    <tr className="bg-white/50 text-center font-black border-b border-black text-[8.5px]">
                                      <th className="border border-black py-1 px-1 w-6">NO</th>
                                      <th className="border border-black py-1 px-1 text-left">NAMA RUANG</th>
                                      <th className="border border-black py-1 px-1 w-10">B</th>
                                      <th className="border border-black py-1 px-1 w-10">R.R</th>
                                      <th className="border border-black py-1 px-1 w-10">R.B</th>
                                      <th className="border border-black py-1 px-1 w-10 bg-slate-100">JML</th>
                                    </tr>
                                  </thead>
                                  <tbody className="bg-white/10 font-bold text-center">
                                    {(Object.entries(sarpras.sdSmp?.rooms || {}) as [string, RoomCondition][]).slice(14).map(([name, r], idx) => {
                                      const total = r.baik + r.rusakRingan + r.rusakBerat;
                                      return (
                                        <tr key={name} className="border-b border-black">
                                          <td className="border border-black py-0.5 px-1">{idx + 15}</td>
                                          <td className="border border-black py-0.5 px-1 text-left uppercase text-[7.5px] font-extrabold truncate">{name}</td>
                                          <td className="border border-black py-0.5 px-1 font-mono">{r.baik || '-'}</td>
                                          <td className="border border-black py-0.5 px-1 font-mono text-amber-700">{r.rusakRingan || '-'}</td>
                                          <td className="border border-black py-0.5 px-1 font-mono text-red-700">{r.rusakBerat || '-'}</td>
                                          <td className="border border-black py-0.5 px-1 bg-slate-50 font-black">{total || '-'}</td>
                                        </tr>
                                      );
                                    })}
                                    {/* Overall Totals row */}
                                    {(() => {
                                      let totB = 0, totRR = 0, totRB = 0, totAll = 0;
                                      (Object.entries(sarpras.sdSmp?.rooms || {}) as [string, RoomCondition][]).forEach(([_, r]) => {
                                        totB += r.baik;
                                        totRR += r.rusakRingan;
                                        totRB += r.rusakBerat;
                                        totAll += (r.baik + r.rusakRingan + r.rusakBerat);
                                      });
                                      return (
                                        <tr className="border-b border-black bg-slate-100 font-black uppercase text-[8px] text-slate-900">
                                          <td className="border border-black py-1 px-1" colSpan={2}>TOTAL REKAPITULASI</td>
                                          <td className="border border-black py-1 px-1 font-mono">{totB}</td>
                                          <td className="border border-black py-1 px-1 font-mono text-amber-700">{totRR}</td>
                                          <td className="border border-black py-1 px-1 font-mono text-red-700">{totRB}</td>
                                          <td className="border border-black py-1 px-1 font-black bg-slate-200">{totAll}</td>
                                        </tr>
                                      );
                                    })()}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Signatures block */}
                        <div className="mt-8 flex justify-between items-start text-xs font-bold uppercase pl-8 pr-12">
                          <div className="text-center pt-3.5">
                            <span>Mengetahui,</span>
                            <span className="block mt-1">Pengawas Sekolah Lalan</span>
                            <span className="block h-16"></span>
                            <span className="underline font-black block">H. SYAMSUL BAHRI, S.Pd., M.Si</span>
                            <span className="block text-[10px] font-mono mt-0.5 font-bold">NIP. 196803201990031005</span>
                          </div>

                          <div className="text-center">
                            <span>Lalan, {selectedReport.submittedAt.split(' ')[0]}</span>
                            <span className="block mt-1">KEPALA SEKOLAH</span>
                            <span className="block h-16"></span>
                            <span className="underline font-black block">
                              {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.name || 'WINDRI WAHYUNIASIH'}
                            </span>
                            <span className="block text-[10px] font-mono mt-0.5 font-bold">
                              {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.nip || 'NUPTK. 198302162022032001'}
                            </span>
                          </div>
                        </div>
                      </>
                    );
                  })()
                ) : printFormatType === 'format_4' ? (
                  // FORMAT 4: DAFTAR HADIR / ABSENSI PEGAWAI
                  (() => {
                    const activeTeacherReports = selectedReport.teacherReports || [];
                    const schoolProfile = profiles.find(p => p.schoolName === selectedReport.schoolName);
                    const village = schoolProfile?.alamatDesa || 'Lalan';
                    
                    const getDaysInMonth = (monthName: string, year: number) => {
                      const monthMap: { [key: string]: number } = {
                        'Januari': 0, 'Februari': 1, 'Maret': 2, 'April': 3, 'Mei': 4, 'Juni': 5,
                        'Juli': 6, 'Agustus': 7, 'September': 8, 'Oktober': 9, 'November': 10, 'Desember': 11
                      };
                      const m = monthMap[monthName] !== undefined ? monthMap[monthName] : 6;
                      return new Date(year, m + 1, 0).getDate();
                    };

                    const isSunday = (day: number, monthName: string, year: number) => {
                      const monthMap: { [key: string]: number } = {
                        'Januari': 0, 'Februari': 1, 'Maret': 2, 'April': 3, 'Mei': 4, 'Juni': 5,
                        'Juli': 6, 'Agustus': 7, 'September': 8, 'Oktober': 9, 'November': 10, 'Desember': 11
                      };
                      const m = monthMap[monthName] !== undefined ? monthMap[monthName] : 6;
                      const d = new Date(year, m, day);
                      return d.getDay() === 0;
                    };

                    const monthNumDays = getDaysInMonth(selectedReport.month, selectedReport.year);
                    
                    // Calculate working days (days that are not Sundays)
                    let SundaysCount = 0;
                    for (let d = 1; d <= monthNumDays; d++) {
                      if (isSunday(d, selectedReport.month, selectedReport.year)) {
                        SundaysCount++;
                      }
                    }
                    const workingDays = monthNumDays - SundaysCount;
                    
                    const supervisorName = selectedReport.level === 'PAUD' ? 'SARTIAH, S.Pd' : 'H. SYAMSUL BAHRI, S.Pd., M.Si';
                    const supervisorNip = selectedReport.level === 'PAUD' ? '19680625 199104 2 001' : '196803201990031005';
                    
                    return (
                      <>
                        {/* Header text with double lines */}
                        <div className="text-center space-y-1 mb-6">
                          <h1 className="text-base font-black uppercase tracking-wide">DAFTAR HADIR GURU DAN TENAGA KEPENDIDIKAN</h1>
                          <h2 className="text-xs font-black uppercase tracking-wide">{selectedReport.schoolName.toUpperCase()}</h2>
                          <p className="text-[10px] font-bold uppercase">KECAMATAN LALAN KABUPATEN MUSI BANYUASIN</p>
                          <div className="h-0.5 bg-black w-full my-1"></div>
                          <div className="h-[1px] bg-black w-full"></div>
                        </div>

                        {/* School meta detail boxes - Double columns */}
                        <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase mb-4 border border-black p-3 bg-white/40">
                          <div className="space-y-1.5">
                            <div className="flex">
                              <span className="w-32">NAMA SEKOLAH</span>
                              <span className="mr-2">:</span>
                              <span className="font-extrabold text-slate-900">{selectedReport.schoolName}</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">NPSN / NSS</span>
                              <span className="mr-2">:</span>
                              <span className="font-mono">{SCHOOL_NPSN[selectedReport.schoolName] || '10605000'}</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">KECAMATAN</span>
                              <span className="mr-2">:</span>
                              <span>LALAN</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">KABUPATEN</span>
                              <span className="mr-2">:</span>
                              <span>MUSI BANYUASIN</span>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex">
                              <span className="w-32">BULAN / TAHUN</span>
                              <span className="mr-2">:</span>
                              <span>{selectedReport.month.toUpperCase()} {selectedReport.year}</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">TAHUN PELAJARAN</span>
                              <span className="mr-2">:</span>
                              <span className="font-mono">2026/2027</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">TAHUN BERDIRI</span>
                              <span className="mr-2">:</span>
                              <span>2011</span>
                            </div>
                            <div className="flex">
                              <span className="w-32">TOTAL HARI KERJA</span>
                              <span className="mr-2">:</span>
                              <span className="font-mono">{workingDays} HARI (EFEKTIF)</span>
                            </div>
                          </div>
                        </div>

                        {/* Main Attendance Grid Table */}
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse border border-black text-[9px]">
                            <thead>
                              <tr className="bg-slate-100 border-b border-black font-extrabold text-center uppercase">
                                <th className="border border-black py-2 px-1 w-6 text-center" rowSpan={2}>NO</th>
                                <th className="border border-black py-2 px-1.5 text-left min-w-[150px]" rowSpan={2}>NAMA LENGKAP & NIP/NUPTK</th>
                                <th className="border border-black py-2 px-1 w-10 text-center text-[8px]" rowSpan={2}>GOL</th>
                                <th className="border border-black py-2 px-1.5 text-left min-w-[100px]" rowSpan={2}>JABATAN</th>
                                <th className="border border-black py-1 px-1 text-center" colSpan={31}>TANGGAL / KEHADIRAN GURU & PEGAWAI</th>
                                <th className="border border-black py-1 px-1 w-32" colSpan={5}>JUMLAH</th>
                                <th className="border border-black py-2 px-1 text-center" rowSpan={2}>KET</th>
                              </tr>
                              <tr className="bg-slate-50 border-b border-black font-extrabold text-center text-[7.5px]">
                                {/* Days columns 01 to 31 */}
                                {Array.from({ length: 31 }).map((_, i) => {
                                  const dayNum = i + 1;
                                  const isSnd = isSunday(dayNum, selectedReport.month, selectedReport.year);
                                  const isInvalid = dayNum > monthNumDays;
                                  return (
                                    <th 
                                      key={dayNum} 
                                      className={`border border-black py-1 w-[18px] text-center ${
                                        isInvalid 
                                          ? 'bg-slate-200 text-slate-300' 
                                          : isSnd 
                                            ? 'bg-red-600 text-white font-black print:bg-red-600 print:text-white' 
                                            : 'text-slate-700 font-mono font-bold'
                                      }`}
                                    >
                                      {String(dayNum).padStart(2, '0')}
                                    </th>
                                  );
                                })}
                                {/* Summary columns */}
                                <th className="border border-black py-1 w-6 text-center font-black bg-blue-50 text-blue-900" title="Hadir">H</th>
                                <th className="border border-black py-1 w-6 text-center font-black bg-red-50 text-red-900" title="Sakit">S</th>
                                <th className="border border-black py-1 w-6 text-center font-black bg-amber-50 text-amber-900" title="Izin">I</th>
                                <th className="border border-black py-1 w-6 text-center font-black bg-slate-50 text-slate-900" title="Alpa">A</th>
                                <th className="border border-black py-1 w-8 text-center font-black bg-slate-200 text-slate-950" title="Jumlah">J</th>
                              </tr>
                            </thead>
                            <tbody className="bg-white/20">
                              {activeTeacherReports.map((tr, idx) => {
                                const s = tr.absensi?.s || 0;
                                const i = tr.absensi?.i || 0;
                                const a = tr.absensi?.a || 0;
                                const totalAbs = s + i + a;
                                const h = Math.max(0, workingDays - totalAbs);
                                
                                return (
                                  <tr key={tr.id} className="border-b border-black hover:bg-white/40 transition-colors">
                                    <td className="border border-black py-1 px-1 text-center font-bold text-slate-500">{idx + 1}</td>
                                    <td className="border border-black py-1 px-1.5 font-bold">
                                      <span className="block font-black text-slate-950 uppercase">{tr.name}</span>
                                      <span className="block text-[7.5px] font-mono text-slate-700">{tr.nip || '-'}</span>
                                    </td>
                                    <td className="border border-black py-1 px-1 text-center font-extrabold text-slate-800 text-[8px]">{tr.pangkatGolongan || '-'}</td>
                                    <td className="border border-black py-1 px-1.5 font-semibold text-slate-700">{tr.jabatan}</td>
                                    
                                    {/* 31 columns of attendance checkboxes/indicators */}
                                    {Array.from({ length: 31 }).map((_, colIdx) => {
                                      const dayNum = colIdx + 1;
                                      const isSnd = isSunday(dayNum, selectedReport.month, selectedReport.year);
                                      const isInvalid = dayNum > monthNumDays;
                                      return (
                                        <td 
                                          key={colIdx} 
                                          className={`border border-black py-1 text-center ${
                                            isInvalid 
                                              ? 'bg-slate-200' 
                                              : isSnd 
                                                ? 'bg-red-100 text-red-700 font-extrabold print:bg-red-100 print:text-red-700' 
                                                : ''
                                          }`}
                                        >
                                          {isInvalid ? (
                                            <span className="text-[7px] text-slate-300 font-bold block select-none">/</span>
                                          ) : isSnd ? (
                                            <span className="text-[7px] font-black uppercase text-red-600 block select-none">M</span>
                                          ) : (
                                            // Empty for teachers to sign/fill
                                            ''
                                          )}
                                        </td>
                                      );
                                    })}

                                    {/* Summary columns */}
                                    <td className="border border-black py-1 text-center font-mono font-black text-blue-700 bg-blue-50/40">{h}</td>
                                    <td className="border border-black py-1 text-center font-mono font-bold text-red-600 bg-red-50/40">{s || '-'}</td>
                                    <td className="border border-black py-1 text-center font-mono font-bold text-amber-600 bg-amber-50/40">{i || '-'}</td>
                                    <td className="border border-black py-1 text-center font-mono font-bold text-slate-500 bg-slate-50/40">{a || '-'}</td>
                                    <td className="border border-black py-1 text-center font-mono font-black text-slate-900 bg-slate-100">{totalAbs || '-'}</td>
                                    
                                    <td className="border border-black py-1 px-1 text-center text-[7.5px] font-medium text-slate-700">{tr.keterangan || '-'}</td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>

                        {/* Legend and Description Block */}
                        <div className="mt-4 flex justify-between items-start text-[8px] font-bold uppercase leading-normal text-slate-700">
                          <div className="border border-black p-2 bg-white/40 space-y-1 rounded">
                            <span className="font-extrabold text-[8.5px] border-b border-black pb-0.5 block mb-1">KETERANGAN / LEGENDA</span>
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center space-x-1">
                                <span className="w-3 h-3 bg-red-600 rounded-sm inline-block"></span>
                                <span>Minggu (M)</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="w-3 h-3 bg-slate-200 rounded-sm inline-block border border-black/10"></span>
                                <span>Luar Bulan</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="text-blue-700 font-extrabold text-[8px]">H : Hadir</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="text-red-600 font-extrabold text-[8px]">S : Sakit</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="text-amber-600 font-extrabold text-[8px]">I : Izin</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="text-slate-500 font-extrabold text-[8px]">A : Alpa</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="text-slate-900 font-extrabold text-[8px]">J : Jumlah Ketidakhadiran</span>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-[7.5px] italic text-slate-500 self-center">
                            * Daftar hadir diisi setiap hari kerja. S/I/A bersumber dari laporan bulanan.
                          </p>
                        </div>

                        {/* Signatures block */}
                        <div className="mt-8 flex justify-between items-start text-xs font-bold uppercase pl-8 pr-12">
                          <div className="text-center pt-3.5">
                            <span>Mengetahui,</span>
                            <span className="block mt-1">Pengawas Sekolah Lalan</span>
                            <span className="block h-16"></span>
                            <span className="underline font-black block">{supervisorName}</span>
                            <span className="block text-[10px] font-mono mt-0.5 font-bold">NIP. {supervisorNip}</span>
                          </div>

                          <div className="text-center">
                            <span>{village}, {monthNumDays} {selectedReport.month} {selectedReport.year}</span>
                            <span className="block mt-1">KEPALA SEKOLAH</span>
                            <span className="block h-16"></span>
                            <span className="underline font-black block">
                              {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.name || 'WINDRI WAHYUNIASIH'}
                            </span>
                            <span className="block text-[10px] font-mono mt-0.5 font-bold">
                              {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.nip || 'NUPTK. 198302162022032001'}
                            </span>
                          </div>
                        </div>
                      </>
                    );
                  })()
                ) : (
                  // ORIGINAL FORMAT 1: DAFTAR KEADAAN GURU / PEGAWAI
                  <>
                    {/* Header text with double lines */}
                    <div className="text-center space-y-1 mb-6">
                      <h1 className="text-lg font-black uppercase tracking-wide">DAFTAR KEADAAN GURU / PEGAWAI</h1>
                      <h2 className="text-sm font-black uppercase tracking-wide">BULAN {selectedReport.month.toUpperCase()} TAHUN {selectedReport.year}</h2>
                      <div className="h-0.5 bg-black w-full my-1"></div>
                      <div className="h-[1px] bg-black w-full"></div>
                    </div>

                    {/* School meta detail boxes - Double columns */}
                    <div className="grid grid-cols-2 gap-4 text-xs font-bold uppercase mb-4 border border-black p-3 bg-white/40">
                      <div className="space-y-1.5">
                        <div className="flex">
                          <span className="w-32">NAMA SEKOLAH</span>
                          <span className="mr-2">:</span>
                          <span className="font-extrabold text-slate-900">{selectedReport.schoolName}</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">TANGGAL BERDIRI</span>
                          <span className="mr-2">:</span>
                          <span>02 Januari 2010</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">NPSN / NSS</span>
                          <span className="mr-2">:</span>
                          <span className="font-mono">{SCHOOL_NPSN[selectedReport.schoolName] || '10605000'}</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">KECAMATAN</span>
                          <span className="mr-2">:</span>
                          <span>LALAN</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex">
                          <span className="w-32">KABUPATEN</span>
                          <span className="mr-2">:</span>
                          <span>MUSI BANYUASIN</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">PROVINSI</span>
                          <span className="mr-2">:</span>
                          <span>SUMATERA SELATAN</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">TAHUN PELAJARAN</span>
                          <span className="mr-2">:</span>
                          <span className="font-mono">2026/2027</span>
                        </div>
                        <div className="flex">
                          <span className="w-32">GURU / PEGAWAI</span>
                          <span className="mr-2">:</span>
                          <span>{activeTeacherReports.length} ORANG (L: {activeTeacherReports.filter(t => t.gender === 'L').length}, P: {activeTeacherReports.filter(t => t.gender === 'P').length})</span>
                        </div>
                      </div>
                    </div>

                    {/* Main spreadsheet grid with thin black borders */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse border border-black text-[10px]">
                        <thead>
                          <tr className="bg-white/50 border-b border-black font-extrabold text-center uppercase">
                            <th className="border border-black py-2 px-1 w-6" rowSpan={2}>NO</th>
                            <th className="border border-black py-2 px-1 text-left min-w-[120px]" rowSpan={2}>NAMA LENGKAP & NIP/NUPTK</th>
                            <th className="border border-black py-2 px-1 w-6" rowSpan={2}>L/P</th>
                            <th className="border border-black py-2 px-1 min-w-[100px]" rowSpan={2}>TEMPAT TANGGAL LAHIR</th>
                            <th className="border border-black py-2 px-1" rowSpan={2}>AGAMA</th>
                            <th className="border border-black py-1 px-1" colSpan={2}>PANGKAT TERAKHIR</th>
                            <th className="border border-black py-1 px-1" colSpan={2}>MASA KERJA JABATAN</th>
                            <th className="border border-black py-2 px-1 min-w-[70px]" rowSpan={2}>PENDIDIKAN TERAKHIR / JURUSAN</th>
                            <th className="border border-black py-2 px-1" rowSpan={2}>JABATAN GURU / PEGAWAI</th>
                            <th className="border border-black py-2 px-1" rowSpan={2}>PNS/CPNS GTT/PTT</th>
                            <th className="border border-black py-2 px-1 w-8" rowSpan={2}>JJM</th>
                            <th className="border border-black py-1 px-1 w-20" colSpan={4}>ABSENSI</th>
                            <th className="border border-black py-2 px-1" rowSpan={2}>KET</th>
                          </tr>
                          <tr className="bg-white/30 border-b border-black font-extrabold text-center uppercase text-[8px]">
                            <th className="border border-black py-1 px-1">GOL. RUANG</th>
                            <th className="border border-black py-1 px-1">TMT</th>
                            <th className="border border-black py-1 px-1">TH</th>
                            <th className="border border-black py-1 px-1">BL</th>
                            <th className="border border-black py-1 px-0.5">S</th>
                            <th className="border border-black py-1 px-0.5">I</th>
                            <th className="border border-black py-1 px-0.5">A</th>
                            <th className="border border-black py-1 px-0.5">JML</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white/20">
                          {activeTeacherReports.map((tr, idx) => {
                            const s = tr.absensi?.s || 0;
                            const i = tr.absensi?.i || 0;
                            const a = tr.absensi?.a || 0;
                            const totalAbs = s + i + a;
                            
                            return (
                              <tr key={tr.id} className="border-b border-black hover:bg-white/40 transition-colors">
                                <td className="border border-black py-1.5 px-1 text-center font-bold">{idx + 1}</td>
                                <td className="border border-black py-1.5 px-1.5 font-bold">
                                  <span className="block font-black text-slate-900 uppercase">{tr.name}</span>
                                  <span className="block text-[8px] font-mono text-slate-700">{tr.nip}</span>
                                </td>
                                <td className="border border-black py-1.5 px-1 text-center font-black">{tr.gender}</td>
                                <td className="border border-black py-1.5 px-1.5 font-medium">{tr.birthPlaceDate}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-medium">{tr.agama}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-bold">{tr.pangkatGolongan}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono text-[8px]">{tr.tmt}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono font-bold">{tr.masaKerjaTahun}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono font-bold">{tr.masaKerjaBulan}</td>
                                <td className="border border-black py-1.5 px-1.5 font-bold">{tr.pendidikanTerakhir}</td>
                                <td className="border border-black py-1.5 px-1.5 font-bold text-slate-800">{tr.jabatan}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-black">{tr.jenisPegawai}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono font-bold">{tr.jjmMinggu}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono font-bold text-red-600">{s || '-'}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono font-bold text-amber-600">{i || '-'}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono font-bold text-slate-500">{a || '-'}</td>
                                <td className="border border-black py-1.5 px-1 text-center font-mono font-black bg-white/30">{totalAbs || '-'}</td>
                                <td className="border border-black py-1.5 px-1 text-center text-[8px] font-medium">{tr.keterangan || '-'}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Dynamic matrix / summary boxes at the bottom of the printable report */}
                    <div className="mt-6 grid grid-cols-3 gap-6 text-[9px] font-bold uppercase leading-tight">
                      
                      {/* Dynamic Summary Col 1: Tetap */}
                      <div className="border border-black p-2 bg-white/40 space-y-1">
                        <div className="border-b border-black pb-1 mb-1 font-black text-[10px]">
                          a. GURU/PEGAWAI TETAP : {summary.tetapCount} ORANG
                        </div>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                          {Object.entries(summary.rankCounts).slice(0, 8).map(([rank, count]) => (
                            <div key={rank} className="flex justify-between border-b border-black/10">
                              <span>GOL. {rank}</span>
                              <span className="font-mono font-extrabold">{count} ORG</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Dynamic Summary Col 2: Tetap Continued */}
                      <div className="border border-black p-2 bg-white/40 space-y-1">
                        <div className="border-b border-black pb-1 mb-1 font-black text-[10px]">
                          GOLONGAN LAINNYA
                        </div>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                          {Object.entries(summary.rankCounts).slice(8).map(([rank, count]) => (
                            <div key={rank} className="flex justify-between border-b border-black/10">
                              <span>GOL. {rank}</span>
                              <span className="font-mono font-extrabold">{count} ORG</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Dynamic Summary Col 3: Honorer counts by Education Level and Gender */}
                      <div className="border border-black p-2 bg-white/40 space-y-1">
                        <div className="border-b border-black pb-1 mb-1 font-black text-[10px]">
                          b. GURU/PEGAWAI HONORER : {summary.honorCount} ORANG
                        </div>
                        <div className="space-y-1">
                          <div className="grid grid-cols-3 border-b border-black text-center text-[8px] font-black">
                            <span className="text-left">PENDIDIKAN</span>
                            <span>L</span>
                            <span>P</span>
                          </div>
                          {Object.entries(summary.eduCounts).map(([edu, genderCounts]) => (
                            <div key={edu} className="grid grid-cols-3 text-center border-b border-black/10">
                              <span className="text-left font-bold">{edu}</span>
                              <span className="font-mono font-black">{genderCounts.L || '-'}</span>
                              <span className="font-mono font-black">{genderCounts.P || '-'}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Signatures block */}
                    <div className="mt-8 flex justify-between items-start text-xs font-bold uppercase pl-8 pr-12">
                      <div className="text-center pt-3.5">
                        <span>Mengetahui,</span>
                        <span className="block mt-1">Pengawas Sekolah Lalan</span>
                        <span className="block h-16"></span>
                        <span className="underline font-black block">H. SYAMSUL BAHRI, S.Pd., M.Si</span>
                        <span className="block text-[10px] font-mono mt-0.5 font-bold">NIP. 196803201990031005</span>
                      </div>

                      <div className="text-center">
                        <span>Lalan, {selectedReport.submittedAt.split(' ')[0]}</span>
                        <span className="block mt-1">KEPALA SEKOLAH</span>
                        <span className="block h-16"></span>
                        <span className="underline font-black block">
                          {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.name || 'WINDRI WAHYUNIASIH'}
                        </span>
                        <span className="block text-[10px] font-mono mt-0.5 font-bold">
                          {activeTeacherReports.find(t => t.jabatan.toUpperCase().includes('KEPALA'))?.nip || 'NUPTK. 198302162022032001'}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* SUB-MODAL PROFILE EDITOR INSIDE THE DRAFT BUILDER */}
      <AnimatePresence>
        {editingTeacher && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in no-print">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-lg overflow-hidden"
            >
              <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500">
                <h3 className="text-xs font-black uppercase tracking-wider inline-flex items-center space-x-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>Lengkapi Profil: {editingTeacher.name}</span>
                </h3>
                <button type="button" onClick={() => setEditingTeacher(null)} className="text-slate-300 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveProfileEdit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs text-slate-700">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Jenis Kelamin</label>
                    <select
                      value={editingTeacher.gender}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, gender: e.target.value as 'L' | 'P' })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-bold focus:outline-none focus:border-indigo-500"
                    >
                      <option value="L">Laki-Laki (L)</option>
                      <option value="P">Perempuan (P)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Agama</label>
                    <input
                      type="text"
                      required
                      value={editingTeacher.agama}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, agama: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-medium focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tempat, Tanggal Lahir</label>
                  <input
                    type="text"
                    required
                    value={editingTeacher.birthPlaceDate}
                    onChange={(e) => setEditingTeacher({ ...editingTeacher, birthPlaceDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-medium focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Golongan (Tulis '-' jika Non-PNS)</label>
                    <input
                      type="text"
                      required
                      value={editingTeacher.pangkatGolongan}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, pangkatGolongan: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-medium focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tanggal TMT</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 2022-03-01"
                      value={editingTeacher.tmt}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, tmt: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Masa Kerja (Tahun)</label>
                    <input
                      type="number"
                      min={0}
                      value={editingTeacher.masaKerjaTahun}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, masaKerjaTahun: parseInt(e.target.value) || 0 })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-mono focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Masa Kerja (Bulan)</label>
                    <input
                      type="number"
                      min={0}
                      max={11}
                      value={editingTeacher.masaKerjaBulan}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, masaKerjaBulan: parseInt(e.target.value) || 0 })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Pendidikan Terakhir & Jurusan</label>
                    <input
                      type="text"
                      required
                      value={editingTeacher.pendidikanTerakhir}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, pendidikanTerakhir: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-medium focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Tugas Jabatan</label>
                    <input
                      type="text"
                      required
                      value={editingTeacher.jabatan}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, jabatan: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-medium focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Kepegawaian</label>
                    <select
                      value={editingTeacher.jenisPegawai}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, jenisPegawai: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-bold focus:outline-none"
                    >
                      <option value="GTT">GTT (Guru Tidak Tetap / Honorer)</option>
                      <option value="PTT">PTT (Pegawai Tidak Tetap / Honorer)</option>
                      <option value="PNS">PNS</option>
                      <option value="CPNS">CPNS</option>
                      <option value="PPPK">PPPK</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Keterangan</label>
                    <input
                      type="text"
                      value={editingTeacher.keterangan}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, keterangan: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-medium focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingTeacher(null)}
                    className="flex-1 border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-black uppercase py-2.5 rounded-lg"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase py-2.5 rounded-lg flex items-center justify-center space-x-1 shadow"
                  >
                    <Check className="w-4 h-4" />
                    <span>Terapkan Profil</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
