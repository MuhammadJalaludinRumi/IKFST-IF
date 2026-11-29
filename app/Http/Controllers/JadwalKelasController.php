<?php

namespace App\Http\Controllers;

use App\Http\Requests\JadwalKelasRequest;
use App\Models\JadwalKelas;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class JadwalKelasController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('jadwal-kelas/index', [
            'jadwal' => JadwalKelas::orderBy('tanggal_jadwal', 'desc')
                ->orderBy('jam_mulai')
                ->paginate(10)
                ->withQueryString(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('jadwal-kelas/create');
    }

    public function store(JadwalKelasRequest $request): RedirectResponse
    {
        JadwalKelas::create($request->validated());

        return to_route('jadwal-kelas.index')
            ->with('success', 'Jadwal kelas berhasil ditambahkan.');
    }

    public function edit(JadwalKelas $jadwal): Response
    {
        return Inertia::render('jadwal-kelas/edit', [
            'jadwal' => $jadwal,
        ]);
    }

    public function update(JadwalKelasRequest $request, JadwalKelas $jadwal): RedirectResponse
    {
        $jadwal->update($request->validated());

        return to_route('jadwal-kelas.index')
            ->with('success', 'Jadwal kelas berhasil diperbarui.');
    }

    public function destroy(JadwalKelas $jadwal): RedirectResponse
    {
        $jadwal->delete();

        return to_route('jadwal-kelas.index')
            ->with('success', 'Jadwal kelas berhasil dihapus.');
    }
}