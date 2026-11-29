import { Link, useForm } from '@inertiajs/react';
import { FormEvent, ReactNode } from 'react';
import { JadwalKelas } from '@/types/jadwal';

type FormData = {
    nama_gedung: string;
    nama_kelas: string;
    tanggal_jadwal: string;
    jam_mulai: string;
    jam_selesai: string;
    sedang_dipakai: '0' | '1';
};

interface Props {
    jadwal?: JadwalKelas;
    submitUrl: string;
    method: 'post' | 'put';
    submitLabel: string;
}

const inputClass =
    'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 ' +
    'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200';

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
    return (
        <div>
            <label className="block text-sm font-medium text-gray-700">{label}</label>
            {children}
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );
}

export default function JadwalForm({ jadwal, submitUrl, method, submitLabel }: Props) {
    const { data, setData, post, put, processing, errors } = useForm<FormData>({
        nama_gedung: jadwal?.nama_gedung ?? '',
        nama_kelas: jadwal?.nama_kelas ?? '',
        tanggal_jadwal: jadwal?.tanggal_jadwal ?? '',
        jam_mulai: jadwal?.jam_mulai?.slice(0, 5) ?? '',
        jam_selesai: jadwal?.jam_selesai?.slice(0, 5) ?? '',
        sedang_dipakai: jadwal?.sedang_dipakai ? '1' : '0',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        method === 'post' ? post(submitUrl) : put(submitUrl);
    };

    return (
        <form onSubmit={submit} className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            {jadwal && (
                <Field label="ID">
                    <input value={jadwal.id} disabled className={`${inputClass} cursor-not-allowed bg-gray-100 text-gray-500`} />
                </Field>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nama Gedung" error={errors.nama_gedung}>
                    <input
                        type="text"
                        value={data.nama_gedung}
                        onChange={(e) => setData('nama_gedung', e.target.value)}
                        placeholder="Contoh: Gedung A"
                        className={inputClass}
                    />
                </Field>

                <Field label="Nama Kelas" error={errors.nama_kelas}>
                    <input
                        type="text"
                        value={data.nama_kelas}
                        onChange={(e) => setData('nama_kelas', e.target.value)}
                        placeholder="Contoh: Kelas 101"
                        className={inputClass}
                    />
                </Field>
            </div>

            <Field label="Tanggal Jadwal Kelas" error={errors.tanggal_jadwal}>
                <input
                    type="date"
                    value={data.tanggal_jadwal}
                    onChange={(e) => setData('tanggal_jadwal', e.target.value)}
                    className={inputClass}
                />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Jam Operasional (Mulai)" error={errors.jam_mulai}>
                    <input
                        type="time"
                        value={data.jam_mulai}
                        onChange={(e) => setData('jam_mulai', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <Field label="Jam Operasional (Selesai)" error={errors.jam_selesai}>
                    <input
                        type="time"
                        value={data.jam_selesai}
                        onChange={(e) => setData('jam_selesai', e.target.value)}
                        className={inputClass}
                    />
                </Field>
            </div>

            <Field label="Status Pemakaian" error={errors.sedang_dipakai}>
                <select
                    value={data.sedang_dipakai}
                    onChange={(e) => setData('sedang_dipakai', e.target.value as '0' | '1')}
                    className={inputClass}
                >
                    <option value="0">Tidak dipakai</option>
                    <option value="1">Sedang dipakai</option>
                </select>
            </Field>

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <Link
                    href="/jadwal-kelas"
                    className="rounded-lg border border-gray-300 px-5 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Batal
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                    {processing ? 'Menyimpan...' : submitLabel}
                </button>
            </div>
        </form>
    );
}