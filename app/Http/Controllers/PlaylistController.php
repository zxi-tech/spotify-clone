<?php

namespace App\Http\Controllers;

use App\Models\Playlist;
use App\Models\Song;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class PlaylistController extends Controller
{
    public function index(Request $request): Response
    {
        $playlists = $request->user()
            ->playlists()
            ->withCount('songs')
            ->latest()
            ->get();

        return Inertia::render('Playlists/Index', [
            'playlists' => $playlists,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('create', Playlist::class);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'is_public' => ['boolean'],
        ]);

        $playlist = $request->user()->playlists()->create([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'is_public' => $validated['is_public'] ?? true,
        ]);

        return redirect()
            ->route('playlists.show', $playlist)
            ->with('success', 'Playlist berhasil dibuat.');
    }

    public function show(Playlist $playlist): Response
    {
        Gate::authorize('view', $playlist);

        $playlist->load('user:id,name');

        $songs = $playlist->songs()
            ->with(['artists', 'album', 'genre'])
            ->approved()
            ->get();

        return Inertia::render('Playlists/Show', [
            'playlist' => $playlist,
            'songs' => $songs,
        ]);
    }

    public function update(Request $request, Playlist $playlist): RedirectResponse
    {
        Gate::authorize('update', $playlist);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'is_public' => ['boolean'],
        ]);

        $playlist->update($validated);

        return back()->with('success', 'Playlist berhasil diperbarui.');
    }

    public function destroy(Playlist $playlist): RedirectResponse
    {
        Gate::authorize('delete', $playlist);

        $playlist->delete();

        return redirect()
            ->route('playlists.index')
            ->with('success', 'Playlist berhasil dihapus.');
    }

    public function addSong(Request $request, Playlist $playlist): RedirectResponse
    {
        Gate::authorize('update', $playlist);

        $validated = $request->validate([
            'song_id' => ['required', 'integer', 'exists:songs,id'],
        ]);

        $song = Song::findOrFail($validated['song_id']);
        Gate::authorize('view', $song);

        if ($playlist->songs()->where('songs.id', $song->id)->exists()) {
            return back()->with('error', 'Lagu tersebut sudah ada di dalam playlist ini.');
        }

        $nextPosition = ($playlist->songs()->max('playlist_song.position') ?? 0) + 1;

        $playlist->songs()->attach($song->id, [
            'position' => $nextPosition,
        ]);

        return back()->with('success', "Ditambahkan ke playlist \"{$playlist->name}\".");
    }

    public function removeSong(Playlist $playlist, Song $song): RedirectResponse
    {
        Gate::authorize('update', $playlist);

        $playlist->songs()->detach($song->id);

        return back()->with('success', 'Lagu dihapus dari playlist.');
    }

    public function reorderSongs(Request $request, Playlist $playlist): RedirectResponse
    {
        Gate::authorize('update', $playlist);

        $validated = $request->validate([
            'song_ids' => ['required', 'array', 'min:1'],
            'song_ids.*' => ['integer', 'distinct', 'exists:songs,id'],
        ]);

        DB::transaction(function () use ($playlist, $validated) {
            foreach ($validated['song_ids'] as $index => $songId) {
                $playlist->songs()->updateExistingPivot($songId, [
                    'position' => $index + 1,
                ]);
            }
        });

        return back()->with('success', 'Urutan lagu playlist diperbarui.');
    }
}