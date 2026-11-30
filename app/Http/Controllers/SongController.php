<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSongRequest;
use App\Models\Album;
use App\Models\Artist;
use App\Models\Genre;
use App\Models\Song;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class SongController extends Controller
{
    public function index(): Response
    {
        $songs = Song::with(['artists', 'album', 'genre'])
            ->recent()
            ->paginate(20);

        return Inertia::render('Songs/Index', [
            'songs' => $songs,
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Song::class);

        return Inertia::render('Songs/Create', [
            'artists' => Artist::orderBy('name')->get(['id', 'name']),
            'albums' => Album::with('artist:id,name')->orderBy('title')->get(['id', 'artist_id', 'title']),
            'genres' => Genre::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreSongRequest $request): RedirectResponse
    {
        Gate::authorize('create', Song::class);

        $validated = $request->validated();
        $user = $request->user();

        $audioPath = $request->file('audio')->store('songs/audio', 'public');
        $coverPath = $request->hasFile('cover')
            ? $request->file('cover')->store('songs/covers', 'public')
            : null;

        try {
            DB::transaction(function () use ($validated, $user, $audioPath, $coverPath) {
                $slug = Str::slug($validated['title']) . '-' . Str::lower(Str::random(6));

                $song = Song::create([
                    'user_id' => $user->id,
                    'album_id' => $validated['album_id'] ?? null,
                    'genre_id' => $validated['genre_id'] ?? null,
                    'title' => $validated['title'],
                    'slug' => $slug,
                    'audio_path' => $audioPath,
                    'cover_path' => $coverPath,
                    'duration' => $validated['duration'] ?? 0,
                    'status' => $user->isAdmin() ? 'approved' : 'pending',
                ]);

                $artistSyncData = [];
                foreach ($validated['artist_ids'] as $index => $artistId) {
                    $artistSyncData[$artistId] = ['is_primary' => $index === 0];
                }

                $song->artists()->sync($artistSyncData);
            });
        } catch (Throwable $e) {
            Storage::disk('public')->delete($audioPath);
            if ($coverPath) {
                Storage::disk('public')->delete($coverPath);
            }

            throw $e;
        }

        $message = $user->isAdmin()
            ? 'Lagu berhasil diunggah dan langsung dipublikasikan.'
            : 'Lagu berhasil diunggah dan sedang menunggu persetujuan admin.';

        return redirect()->route('songs.index')->with('success', $message);
    }

    public function show(Song $song): Response
    {
        Gate::authorize('view', $song);

        $song->load(['artists', 'album.artist', 'genre', 'uploader:id,name']);

        return Inertia::render('Songs/Show', [
            'song' => $song,
        ]);
    }

    public function destroy(Song $song): RedirectResponse
    {
        Gate::authorize('delete', $song);

        $audioPath = $song->audio_path;
        $coverPath = $song->cover_path;

        $song->delete();

        if ($audioPath) {
            Storage::disk('public')->delete($audioPath);
        }
        if ($coverPath) {
            Storage::disk('public')->delete($coverPath);
        }

        return back()->with('success', 'Lagu berhasil dihapus.');
    }
}