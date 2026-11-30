<?php

namespace App\Http\Controllers;

use App\Models\Song;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class FavoriteController extends Controller
{
    public function index(Request $request): Response
    {
        $songs = $request->user()
            ->favoriteSongs()
            ->with(['artists', 'album', 'genre'])
            ->approved()
            ->get();

        return Inertia::render('Favorites/Index', [
            'songs' => $songs,
        ]);
    }

    public function toggle(Request $request, Song $song): RedirectResponse
    {
        Gate::authorize('view', $song);

        $user = $request->user();
        $exists = $user->favoriteSongs()->where('songs.id', $song->id)->exists();

        if ($exists) {
            $user->favoriteSongs()->detach($song->id);
            return back()->with('success', 'Dihapus dari Liked Songs.');
        }

        $user->favoriteSongs()->attach($song->id);
        return back()->with('success', 'Ditambahkan ke Liked Songs.');
    }
}