import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';

type SharedProps = { flash?: { success?: string | null } };

export default function SiteLayout({ children }: PropsWithChildren) {
    const { flash } = usePage<SharedProps>().props;
    const [open, setOpen] = useState(false);

    return (
        <div className="flex min-h-screen flex-col bg-white text-gray-900">
            {/* NAVBAR */}
            <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                    <Link href="/jadwal-kelas" className="flex items-center gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-lg font-bold text-white">
                            G
                        </span>
                        <span className="text-lg font-bold text-gray-900">
                            Jadwal<span className="text-green-600">Gedung</span>
                        </span>
                    </Link>

                    {/* Desktop */}
                    <nav className="hidden items-center gap-3 md:flex">
                        <Link
                            href="/jadwal-kelas"
                            className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                        >
                            Daftar Jadwal
                        </Link>
                        <Link
                            href="/jadwal-kelas/create"
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                        >
                            + Tambah Jadwal
                        </Link>
                    </nav>

                    {/* Hamburger mobile */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
                        aria-label="Menu"
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            {open ? (
                                <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
                            ) : (
                                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {open && (
                    <div className="space-y-2 border-t border-gray-200 bg-white px-4 py-3 md:hidden">
                        <Link
                            href="/jadwal-kelas"
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                        >
                            Daftar Jadwal
                        </Link>
                        <Link
                            href="/jadwal-kelas/create"
                            className="block rounded-lg bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
                        >
                            + Tambah Jadwal
                        </Link>
                    </div>
                )}
            </header>

            {/* CONTENT */}
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
                {flash?.success && (
                    <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                        {flash.success}
                    </div>
                )}
                {children}
            </main>

            {/* FOOTER */}
            <footer className="border-t border-gray-200 bg-gray-50">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-gray-600 sm:flex-row">
                    <p>
                        © {new Date().getFullYear()} <span className="font-semibold text-gray-900">IKFST-IF</span>.
                        Semua hak dilindungi.
                    </p>
                    <p className="text-gray-500">
                        Dibuat dengan <span className="text-green-600">Laravel</span> &{' '}
                        <span className="text-blue-600">React</span>
                    </p>
                </div>
            </footer>
        </div>
    );
}