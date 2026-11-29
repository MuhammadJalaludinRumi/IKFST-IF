export interface JadwalKelas {
    id: number;
    nama_gedung: string;
    nama_kelas: string;
    tanggal_jadwal: string; // Y-m-d
    jam_mulai: string;      // H:i:s
    jam_selesai: string;    // H:i:s
    sedang_dipakai: boolean;
}

export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
}