<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Album;
use App\Models\Artist;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AlbumController extends Controller
{
    public function index(): Response
    {
        $albums = Album::with('artist:id,name')
            ->withCount('songs')
            ->latest()
            ->paginate(15);

        $artists = Artist::orderBy('name')->get(['id', 'name']);

        return Inertia::render('Admin/Albums/Index', [
            'albums' => $albums,
            'artists' => $artists,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'artist_id' => ['required', 'integer', 'exists:artists,id'],
            'title' => ['required', 'string', 'max:255'],
            'release_year' => ['nullable', 'integer', 'min:1900', 'max:' . (date('Y') + 1)],
            'cover' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ]);

        $coverPath = $request->hasFile('cover')
            ? $request->file('cover')->store('albums/covers', 'public')
            : null;

        Album::create([
            'artist_id' => $validated['artist_id'],
            'title' => $validated['title'],
            'slug' => Str::slug($validated['title']) . '-' . Str::lower(Str::random(5)),
            'release_year' => $validated['release_year'] ?? null,
            'cover_path' => $coverPath,
        ]);

        return back()->with('success', 'Album berhasil ditambahkan.');
    }

    public function update(Request $request, Album $album): RedirectResponse
    {
        $validated = $request->validate([
            'artist_id' => ['required', 'integer', 'exists:artists,id'],
            'title' => ['required', 'string', 'max:255'],
            'release_year' => ['nullable', 'integer', 'min:1900', 'max:' . (date('Y') + 1)],
            'cover' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ]);

        $coverPath = $album->cover_path;
        if ($request->hasFile('cover')) {
            if ($coverPath) {
                Storage::disk('public')->delete($coverPath);
            }
            $coverPath = $request->file('cover')->store('albums/covers', 'public');
        }

        $album->update([
            'artist_id' => $validated['artist_id'],
            'title' => $validated['title'],
            'release_year' => $validated['release_year'] ?? null,
            'cover_path' => $coverPath,
        ]);

        return back()->with('success', 'Album berhasil diperbarui.');
    }

    public function destroy(Album $album): RedirectResponse
    {
        if ($album->cover_path) {
            Storage::disk('public')->delete($album->cover_path);
        }

        $album->delete();

        return back()->with('success', 'Album berhasil dihapus.');
    }
}