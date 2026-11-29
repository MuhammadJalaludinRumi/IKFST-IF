import { Head } from '@inertiajs/react';
import SiteLayout from '@/layouts/site-layout';
import JadwalForm from './form';

export default function Create() {
    return (
        <SiteLayout>
            <Head title="Tambah Jadwal" />
            <div className="mx-auto max-w-2xl">
                <h1 className="mb-1 text-2xl font-bold text-gray-900">Tambah Jadwal Kelas</h1>
                <p className="mb-6 text-sm text-gray-500">Isi data jadwal kelas baru di bawah ini.</p>
                <JadwalForm submitUrl="/jadwal-kelas" method="post" submitLabel="Simpan" />
            </div>
        </SiteLayout>
    );
}