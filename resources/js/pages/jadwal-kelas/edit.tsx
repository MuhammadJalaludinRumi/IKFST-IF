import { Head } from '@inertiajs/react';
import SiteLayout from '@/layouts/site-layout';
import { JadwalKelas } from '@/types/jadwal';
import JadwalForm from './form';

export default function Edit({ jadwal }: { jadwal: JadwalKelas }) {
    return (
        <SiteLayout>
            <Head title="Edit Jadwal" />
            <div className="mx-auto max-w-2xl">
                <h1 className="mb-1 text-2xl font-bold text-gray-900">Edit Jadwal Kelas</h1>
                <p className="mb-6 text-sm text-gray-500">Perbarui data jadwal kelas.</p>
                <JadwalForm
                    jadwal={jadwal}
                    submitUrl={`/jadwal-kelas/${jadwal.id}`}
                    method="put"
                    submitLabel="Perbarui"
                />
            </div>
        </SiteLayout>
    );
}