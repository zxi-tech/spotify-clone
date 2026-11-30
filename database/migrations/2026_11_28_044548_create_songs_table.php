<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('songs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('album_id')->nullable()->constrained('albums')->nullOnDelete();
            $table->foreignId('genre_id')->nullable()->constrained('genres')->nullOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('audio_path');
            $table->string('cover_path')->nullable();
            $table->unsignedInteger('duration')->default(0);
            $table->unsignedBigInteger('play_count')->default(0);
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->timestamps();

            $table->index(['status', 'created_at']);
            $table->index(['status', 'play_count']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('songs');
    }
};