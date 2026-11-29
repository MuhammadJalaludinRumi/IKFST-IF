import { Head, Link, router } from '@inertiajs/react';
import SiteLayout from '@/layouts/site-layout';
import { JadwalKelas, Paginated } from '@/types/jadwal';

function StatusBadge({ dipakai }: { dipakai: boolean }) {
    return dipakai ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            <span className="h-2 w-2 rounded-full bg-red-600" /> Sedang dipakai
        </span>
    ) : (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-600" /> Tidak dipakai
        </span>
    );
}

const formatTanggal = (tgl: string) =>
    new Date(tgl).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

const formatJam = (mulai: string, selesai: string) => `${mulai.slice(0, 5)} - ${selesai.slice(0, 5)}`;

function ActionButtons({ item }: { item: JadwalKelas }) {
    const hapus = () => {
        if (confirm(`Hapus jadwal "${item.nama_kelas}" di ${item.nama_gedung}?`)) {
            router.delete(`/jadwal-kelas/${item.id}`, { preserveScroll: true });
        }
    };

    return (
        <div className="flex gap-2">
            <Link
                href={`/jadwal-kelas/${item.id}/edit`}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
                Edit
            </Link>
            <button
                onClick={hapus}
                className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 hover:bg-gray-100"
            >
                Delete
            </button>
        </div>
    );
}

export default function Index({ jadwal }: { jadwal: Paginated<JadwalKelas> }) {
    return (
        <SiteLayout>
            <Head title="Daftar Jadwal Kelas" />

            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Jadwal Kelas</h1>
                    <p className="text-sm text-gray-500">Total {jadwal.total} jadwal tercatat.</p>
                </div>
                <Link
                    href="/jadwal-kelas/create"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
                >
                    + Tambah Jadwal
                </Link>
            </div>

            {jadwal.data.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center text-gray-500">
                    Belum ada data jadwal kelas.
                </div>
            ) : (
                <>
                    {/* TABEL (desktop) */}
                    <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-xs font-semibold uppercase tracking-wide text-gray-600">
                                <tr>
                                    <th className="px-4 py-3">ID</th>
                                    <th className="px-4 py-3">Nama Gedung</th>
                                    <th className="px-4 py-3">Nama Kelas</th>
                                    <th className="px-4 py-3">Tanggal</th>
                                    <th className="px-4 py-3">Jam Operasional</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {jadwal.data.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-gray-500">{item.id}</td>
                                        <td className="px-4 py-3 font-medium text-gray-900">{item.nama_gedung}</td>
                                        <td className="px-4 py-3 text-gray-800">{item.nama_kelas}</td>
                                        <td className="px-4 py-3 text-gray-700">{formatTanggal(item.tanggal_jadwal)}</td>
                                        <td className="px-4 py-3 text-gray-700">
                                            {formatJam(item.jam_mulai, item.jam_selesai)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <StatusBadge dipakai={item.sedang_dipakai} />
                                        </td>
                                        <td className="px-4 py-3">
                                            <ActionButtons item={item} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* KARTU (mobile) */}
                    <div className="space-y-4 md:hidden">
                        {jadwal.data.map((item) => (
                            <div key={item.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                                <div className="mb-3 flex items-start justify-between gap-2">
                                    <div>
                                        <p className="text-xs text-gray-400">#{item.id}</p>
                                        <h3 className="font-semibold text-gray-900">{item.nama_kelas}</h3>
                                        <p className="text-sm text-gray-600">{item.nama_gedung}</p>
                                    </div>
                                    <StatusBadge dipakai={item.sedang_dipakai} />
                                </div>
                                <dl className="mb-4 grid grid-cols-2 gap-2 text-sm">
                                    <div>
                                        <dt className="text-xs text-gray-400">Tanggal</dt>
                                        <dd className="text-gray-800">{formatTanggal(item.tanggal_jadwal)}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-gray-400">Jam Operasional</dt>
                                        <dd className="text-gray-800">{formatJam(item.jam_mulai, item.jam_selesai)}</dd>
                                    </div>
                                </dl>
                                <ActionButtons item={item} />
                            </div>
                        ))}
                    </div>

                    {/* PAGINATION */}
                    {jadwal.last_page > 1 && (
                        <div className="mt-6 flex flex-wrap justify-center gap-1">
                            {jadwal.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-lg border px-3 py-1.5 text-sm ${
                                        link.active
                                            ? 'border-blue-600 bg-blue-600 text-white'
                                            : link.url
                                              ? 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
                                              : 'pointer-events-none border-gray-200 bg-gray-50 text-gray-400'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}
        </SiteLayout>
    );
}