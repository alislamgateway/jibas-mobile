export type UserLevel = 1 | 2 | 3 | 4; // 1: Landlord, 2: Pegawai, 3: Siswa, 4: Calon Siswa

export interface UserData {
  uid?: string;
  replid?: number;
  nis?: string;
  nip?: string;
  nopendaftaran?: string;
  nama: string;
  foto?: string | null;
  level: UserLevel;
  is_finance?: number;
  [key: string]: any;
}

export interface LoginResponse {
  status?: string;
  success?: boolean;
  source?: string;
  data?: UserData;
  user?: UserData;
  message?: string;
}

export type LoginStatus = "siswa" | "calonsiswa" | "pegawai";

export interface FinanceInfo {
  saldo?: number;
  tabungan?: number;
  total_tagihan?: number;
  [key: string]: any;
}

export interface BillItem {
  id: string;
  nama: string;
  nominal: number;
  terbayar: number;
  sisa: number;
  rencana_cicilan?: number;
  jatuh_tempo?: string;
  kategori?: string;
  status?: "pending" | "waiting" | "verified";
}

export interface PaymentRequest {
  id: string;
  billId: string;
  billName: string;
  studentNis: string;
  studentName: string;
  amount: number;
  proofPhoto: string;
  status: "waiting" | "verified" | "rejected";
  createdAt: any;
  verifiedAt?: any;
  verifiedBy?: string;
}

export interface FinanceResponse {
  status: string;
  data: {
    info: FinanceInfo;
    tagihan: BillItem[];
  };
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  category: string;
  image?: string;
  createdAt: any;
  createdBy: string;
  authorName: string;
}

export interface AgendaItem {
  id: string;
  title: string;
  description: string;
  date: string; // ISO format
  location?: string;
  createdAt: any;
  createdBy: string;
  authorName: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileType: string;
  createdAt: any;
  createdBy: string;
  authorName: string;
}

export interface CalendarEvent {
  id_kalender: number;
  nama_kalender: string;
  status_aktif: number;
  status_terlihat: number;
  idtahunajaran: number;
  departemen: string;
  id_aktivitas: number;
  tanggalawal: string;
  tanggalakhir: string;
  kegiatan: string;
  keterangan: string;
}
