<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JadwalKelas extends Model
{
    protected $table = 'jadwal_kelas';

    protected $fillable = [
        'nama_gedung',
        'nama_kelas',
        'tanggal_jadwal',
        'jam_mulai',
        'jam_selesai',
        'sedang_dipakai',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_jadwal' => 'date:Y-m-d',
            'sedang_dipakai' => 'boolean',
        ];
    }
}