import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Gallery API
app.get("/api/jbsvcr/gallery", (req, res) => {
    const data = [
      {
        "replid": 30,
        "judul": "TAHFIDZ QUR'AN 2026",
        "tanggal": "2026-03-31T11:25:03.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "SITI MUNIROH",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2026/30_20050_WhatsApp_Image_2026-03-13_at_17.45.02.jpeg",
        "tgl_display": "31 Maret 2026"
      },
      {
        "replid": 29,
        "judul": "KEGIATAN LOMBA DALAM RANGKA MENYAMBUT HARI KEMERDEKAAN INDONESIA YANG KE 79TH",
        "tanggal": "2024-08-19T15:24:30.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2024/29_25496_IMG_2886.JPG",
        "tgl_display": "19 Agustus 2024"
      },
      {
        "replid": 26,
        "judul": "ESKUL BADMINTON",
        "tanggal": "2023-11-03T09:37:29.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/26_58023_BADMINTON_2.jpeg",
        "tgl_display": "03 November 2023"
      },
      {
        "replid": 25,
        "judul": "PPDB SDI HIDAYATUL ISLAMIYAH",
        "tanggal": "2023-07-27T09:32:36.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/25_69612_WhatsApp_Image_2023-07-27_at_8.29.23_AM.jpeg",
        "tgl_display": "27 Juli 2023"
      },
      {
        "replid": 24,
        "judul": "SOSIALISASI STOP BULLIYING",
        "tanggal": "2023-07-27T09:30:56.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/24_26301_WhatsApp_Image_2023-07-27_at_8.27.49_AM.jpeg",
        "tgl_display": "27 Juli 2023"
      },
      {
        "replid": 23,
        "judul": "PAWAI SAMBUT TAHUN BARU ISLAM 1445 H",
        "tanggal": "2023-07-18T15:26:54.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "SITI MUNIROH",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/23_15174_20230718_085035.jpg",
        "tgl_display": "18 Juli 2023"
      },
      {
        "replid": 22,
        "judul": "MAADING KELAS 6",
        "tanggal": "2023-07-04T10:50:33.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/22_99067_WhatsApp_Image_2023-07-04_at_10.48.25_AM.jpeg",
        "tgl_display": "04 Juli 2023"
      },
      {
        "replid": 21,
        "judul": "MADING SISWA KELAS 1A",
        "tanggal": "2023-07-04T10:41:35.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/21_33537_WhatsApp_Image_2023-07-04_at_10.39.47_AM.jpeg",
        "tgl_display": "04 Juli 2023"
      },
      {
        "replid": 20,
        "judul": "UJIAN BERBASIS KOMPUTER ANBK - CBT",
        "tanggal": "2023-07-02T15:58:17.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "SITI MUNIROH",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/20_60673_20211117_080810.jpg",
        "tgl_display": "02 Juli 2023"
      },
      {
        "replid": 19,
        "judul": "KANTIN HIDIS",
        "tanggal": "2023-06-28T16:02:32.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/19_18971_WhatsApp_Image_2023-06-28_at_4.00.22_PM_(1).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 18,
        "judul": "PERPISAHAN & WISUDA KELAS VI",
        "tanggal": "2023-06-28T15:51:06.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/18_35139_WhatsApp_Image_2023-06-28_at_3.30.13_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 17,
        "judul": "PROJEK PENGUATAN PROFIL PELAJAR PANCASILA (P5)",
        "tanggal": "2023-06-28T15:49:32.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/17_53075_WhatsApp_Image_2023-06-28_at_3.30.50_PM_(1).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 16,
        "judul": "SDI HIDAYATUL ISLAMIYAH",
        "tanggal": "2023-06-28T15:47:15.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/16_20546_WhatsApp_Image_2023-06-28_at_3.31.09_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 15,
        "judul": "MARCHING BAND",
        "tanggal": "2023-06-28T15:46:02.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/15_22281_WhatsApp_Image_2023-06-28_at_3.32.00_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 14,
        "judul": "PRAMUKA",
        "tanggal": "2023-06-28T15:42:47.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/14_72886_WhatsApp_Image_2023-06-28_at_3.28.14_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 13,
        "judul": "TEKNIKAL MEETING",
        "tanggal": "2023-06-28T15:40:12.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/13_96401_WhatsApp_Image_2023-06-28_at_3.29.43_PM_(1).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 12,
        "judul": "MARKET DAY",
        "tanggal": "2023-06-28T15:37:06.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/12_92692_WhatsApp_Image_2023-06-28_at_3.25.44_PM_(2).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 11,
        "judul": "PEDULI BENCANA",
        "tanggal": "2023-06-28T15:35:18.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/11_86394_WhatsApp_Image_2023-06-28_at_3.25.09_PM_(1).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 10,
        "judul": "KUNJUNGAN MUSEUM",
        "tanggal": "2023-06-28T15:22:33.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/10_68790_WhatsApp_Image_2023-06-28_at_3.08.45_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 9,
        "judul": "PESERTA DIDIK BERPRESTASI",
        "tanggal": "2023-06-28T15:18:03.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/9_81493_WhatsApp_Image_2023-06-28_at_3.08.47_PM_(1).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 8,
        "judul": "SDI HIDAYATUL ISLAMIYAH",
        "tanggal": "2023-06-28T15:16:08.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/8_23009_WhatsApp_Image_2023-06-28_at_3.11.45_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 7,
        "judul": "MAULID NABI MUHAMMAD SAW",
        "tanggal": "2023-06-28T14:53:25.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/7_74386_WhatsApp_Image_2023-06-28_at_2.43.20_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 6,
        "judul": "KEGIATAN SISWA UJIAN",
        "tanggal": "2023-06-28T13:49:29.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/6_39172_WhatsApp_Image_2023-05-02_at_8.38.37_AM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 5,
        "judul": "prestasi siswa menjuari lomba O2SN TINGKAT KECAMATAN CIPAYUNG",
        "tanggal": "2023-06-28T13:41:43.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/5_12630_WhatsApp_Image_2023-06-28_at_1.39.47_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 4,
        "judul": "kegiatan sekolah",
        "tanggal": "2023-06-28T13:11:58.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/4_45619_WhatsApp_Image_2023-06-28_at_1.10.53_PM_(2).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 3,
        "judul": "ESKUL FUTSAL",
        "tanggal": "2023-06-28T12:22:47.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/3_48765_WhatsApp_Image_2023-06-28_at_12.21.06_PM_(1).jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 2,
        "judul": "ESKUL BERENANG",
        "tanggal": "2023-06-28T12:19:51.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "RAHMAT SHOLIKIN",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/2_44994_WhatsApp_Image_2023-06-28_at_12.15.30_PM.jpeg",
        "tgl_display": "28 Juni 2023"
      },
      {
        "replid": 1,
        "judul": "Eskul Menari",
        "tanggal": "2023-06-26T14:43:48.000Z",
        "departemen": "SDI-H Islamiyah",
        "nama_pengirim": "SITI MUNIROH",
        "photo_cover": "https://lab.hidis.id/filesharing/anjungan/galeri/2023/1_82251_logohidis.jpeg",
        "tgl_display": "26 Juni 2023"
      }
    ];

    res.json({
      status: "sukses",
      source: "redis",
      data
    });
  });

// Fingerprint API Mock
app.get("/api/jbssat/fingerprint", (req, res) => {
  res.json({
    "total": 77,
    "data": [
      {
        "id": 55126,
        "tanggal": "2026-03-31T00:00:00.000Z",
        "jam_datang": "06:57:37",
        "jam_pulang": null,
        "nomor_induk": "2013021012",
        "nama": "AHMAD",
        "source": "F",
        "machine_id": 20
      },
      {
        "id": 55124,
        "tanggal": "2026-03-31T00:00:00.000Z",
        "jam_datang": "06:42:38",
        "jam_pulang": null,
        "nomor_induk": "1644",
        "nama": "ATHIFAH NURAINI",
        "source": "F",
        "machine_id": 301
      }
    ]
  });
});

// FaceID API Mock
app.get("/api/jbssat/faceid", (req, res) => {
  res.json({
    "status": "SUCCESS_FACEID_JAKARTA",
    "source": "dbSat_Remote",
    "meta": {
      "lokasi": "Server Jakarta 10.147.18.31",
      "tipe": "Face Recognition",
      "waktu_update": "05.44.35"
    },
    "total": 1,
    "data": [
      {
        "id": 55048,
        "tanggal": "2026-03-31T00:00:00.000Z",
        "jam_datang": "05:10:53",
        "jam_pulang": "12:03:04",
        "update_terakhir": "2026-03-31T12:03:04.000Z",
        "nomor_induk": "2335621999",
        "nama": "MOH. MUROKIBU W.M",
        "source": "W",
        "face_token": "35144",
        "tipe_user": 1
      },
      {
        "id": 55049,
        "tanggal": "2026-03-31T00:00:00.000Z",
        "jam_datang": null,
        "jam_pulang": "16:45:12",
        "update_terakhir": "2026-03-31T16:45:12.000Z",
        "nomor_induk": "2001072003",
        "nama": "USER TEST PULANG",
        "source": "W",
        "face_token": "35145",
        "tipe_user": 1
      }
    ]
  });
});

async function setupServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    
    // SPA fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

// Only start the server if this file is run directly
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const PORT = 3000;
  setupServer().then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  });
}

export default app;
