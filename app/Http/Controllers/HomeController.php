<?php

namespace App\Http\Controllers;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Genre;
use App\Models\Song;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $recentlyAdded = Song::with(['artists', 'album', 'genre'])
            ->recent()
            ->limit(8)
            ->get();

        $popularSongs = Song::with(['artists', 'album', 'genre'])
            ->popular()
            ->limit(8)
            ->get();

        $featuredAlbums = Album::with('artist:id,name,slug')
            ->withCount(['songs' => fn ($query) => $query->approved()])
            ->latest()
            ->limit(6)
            ->get();

        $artists = Artist::withCount(['songs' => fn ($query) => $query->approved()])
            ->orderByDesc('songs_count')
            ->limit(6)
            ->get();

        $genres = Genre::withCount(['songs' => fn ($query) => $query->approved()])
            ->orderBy('name')
            ->get();

        $recentlyPlayed = collect();
        if ($user = $request->user()) {
            $recentSongIds = $user->listeningHistories()
                ->select('song_id')
                ->limit(25)
                ->pluck('song_id')
                ->unique()
                ->take(6)
                ->values();

            if ($recentSongIds->isNotEmpty()) {
                $recentlyPlayed = Song::with(['artists', 'album'])
                    ->approved()
                    ->whereIn('id', $recentSongIds)
                    ->get()
                    ->sortBy(fn ($song) => $recentSongIds->search($song->id))
                    ->values();
            }
        }

        return Inertia::render('Home', [
            'recentlyAdded' => $recentlyAdded,
            'popularSongs' => $popularSongs,
            'featuredAlbums' => $featuredAlbums,
            'artists' => $artists,
            'genres' => $genres,
            'recentlyPlayed' => $recentlyPlayed,
        ]);
    }
}