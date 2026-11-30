<?php

namespace Database\Seeders;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Genre;
use App\Models\Playlist;
use App\Models\Song;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            // 1. Seed Users (1 Admin & 1 Regular User)
            $admin = User::updateOrCreate(
                ['email' => 'admin@spotifyclone.test'],
                [
                    'name' => 'Platform Admin',
                    'password' => Hash::make('password'),
                    'role' => 'admin',
                ]
            );

            $user = User::updateOrCreate(
                ['email' => 'user@spotifyclone.test'],
                [
                    'name' => 'Alex Listener',
                    'password' => Hash::make('password'),
                    'role' => 'user',
                ]
            );

            // 2. Seed Genres
            $genresData = [
                ['name' => 'Pop', 'color' => '#E13300'],
                ['name' => 'Indie', 'color' => '#608108'],
                ['name' => 'Electronic', 'color' => '#1E3264'],
                ['name' => 'Lo-Fi', 'color' => '#8D67AB'],
                ['name' => 'Rock', 'color' => '#BA5D07'],
                ['name' => 'Jazz', 'color' => '#477D95'],
            ];

            $genres = [];
            foreach ($genresData as $g) {
                $genres[$g['name']] = Genre::updateOrCreate(
                    ['slug' => Str::slug($g['name'])],
                    [
                        'name' => $g['name'],
                        'color' => $g['color'],
                    ]
                );
            }

            // 3. Seed Artists
            $artistLuna = Artist::updateOrCreate(
                ['slug' => 'luna-echo'],
                [
                    'name' => 'Luna Echo',
                    'bio' => 'Electronic and ambient synth producer crafting late-night soundscapes.',
                ]
            );

            $artistVelvet = Artist::updateOrCreate(
                ['slug' => 'the-velvet-static'],
                [
                    'name' => 'The Velvet Static',
                    'bio' => 'Alternative indie collective blending warm guitars with analog drums.',
                ]
            );

            $artistKairo = Artist::updateOrCreate(
                ['slug' => 'kairo-beats'],
                [
                    'name' => 'Kairo Beats',
                    'bio' => 'Chillhop and lo-fi instrumentalist focused on study and focus rhythms.',
                ]
            );

            // 4. Seed Albums
            $albumNeon = Album::updateOrCreate(
                ['slug' => 'neon-horizons'],
                [
                    'artist_id' => $artistLuna->id,
                    'title' => 'Neon Horizons',
                    'release_year' => 2026,
                ]
            );

            $albumMidnight = Album::updateOrCreate(
                ['slug' => 'midnight-frequency'],
                [
                    'artist_id' => $artistVelvet->id,
                    'title' => 'Midnight Frequency',
                    'release_year' => 2025,
                ]
            );

            // 5. Seed Songs & Attach Artists (Many-to-Many)
            $song1 = Song::updateOrCreate(
                ['slug' => 'starlight-drive'],
                [
                    'user_id' => $admin->id,
                    'album_id' => $albumNeon->id,
                    'genre_id' => $genres['Electronic']->id,
                    'title' => 'Starlight Drive',
                    'audio_path' => 'songs/audio/sample-1.mp3',
                    'duration' => 214,
                    'play_count' => 1420,
                    'status' => 'approved',
                ]
            );
            $song1->artists()->sync([
                $artistLuna->id => ['is_primary' => true],
                $artistKairo->id => ['is_primary' => false], // Collaboration
            ]);

            $song2 = Song::updateOrCreate(
                ['slug' => 'echoes-in-the-rain'],
                [
                    'user_id' => $admin->id,
                    'album_id' => $albumMidnight->id,
                    'genre_id' => $genres['Indie']->id,
                    'title' => 'Echoes in the Rain',
                    'audio_path' => 'songs/audio/sample-2.mp3',
                    'duration' => 198,
                    'play_count' => 980,
                    'status' => 'approved',
                ]
            );
            $song2->artists()->sync([
                $artistVelvet->id => ['is_primary' => true],
            ]);

            $song3 = Song::updateOrCreate(
                ['slug' => 'coffee-shop-tape'],
                [
                    'user_id' => $user->id,
                    'album_id' => null, // Single
                    'genre_id' => $genres['Lo-Fi']->id,
                    'title' => 'Coffee Shop Tape',
                    'audio_path' => 'songs/audio/sample-3.mp3',
                    'duration' => 165,
                    'play_count' => 540,
                    'status' => 'approved',
                ]
            );
            $song3->artists()->sync([
                $artistKairo->id => ['is_primary' => true],
            ]);

            $song4 = Song::updateOrCreate(
                ['slug' => 'unreleased-demo-track'],
                [
                    'user_id' => $user->id,
                    'album_id' => null,
                    'genre_id' => $genres['Pop']->id,
                    'title' => 'Unreleased Demo Track',
                    'audio_path' => 'songs/audio/sample-4.mp3',
                    'duration' => 180,
                    'play_count' => 0,
                    'status' => 'pending', // Pending admin approval
                ]
            );
            $song4->artists()->sync([
                $artistVelvet->id => ['is_primary' => true],
            ]);

            // 6. Seed Default Playlist & Favorites for Regular User
            $playlist = Playlist::updateOrCreate(
                ['user_id' => $user->id, 'name' => 'Late Night Coding'],
                [
                    'description' => 'Deep focus electronic and lo-fi tracks.',
                    'is_public' => true,
                ]
            );

            $playlist->songs()->sync([
                $song1->id => ['position' => 1],
                $song3->id => ['position' => 2],
            ]);

            $user->favoriteSongs()->syncWithoutDetaching([$song1->id, $song2->id]);
        });
    }
}