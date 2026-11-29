<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class JadwalKelasRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_gedung'    => ['required', 'string', 'max:255'],
            'nama_kelas'     => ['required', 'string', 'max:255'],
            'tanggal_jadwal' => ['required', 'date'],
            'jam_mulai'      => ['required', 'date_format:H:i'],
            'jam_selesai'    => ['required', 'date_format:H:i', 'after:jam_mulai'],
            'sedang_dipakai' => ['required', 'boolean'],
        ];
    }

    public function attributes(): array
    {
        return [
            'nama_gedung'    => 'nama gedung',
            'nama_kelas'     => 'nama kelas',
            'tanggal_jadwal' => 'tanggal jadwal',
            'jam_mulai'      => 'jam mulai',
            'jam_selesai'    => 'jam selesai',
            'sedang_dipakai' => 'status pemakaian',
        ];
    }
}