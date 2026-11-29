<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jadwal_kelas', function (Blueprint $table) {
            $table->id();
            $table->string('nama_gedung');
            $table->string('nama_kelas');
            $table->date('tanggal_jadwal');
            $table->time('jam_mulai');
            $table->time('jam_selesai');
            $table->boolean('sedang_dipakai')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jadwal_kelas');
    }
};