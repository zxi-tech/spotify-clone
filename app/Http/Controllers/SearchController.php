<?php

namespace App\Http\Controllers;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Genre;
use App\Models\Song;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SearchController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $query = trim((string) $request->input('q', ''));

        $songs = collect();
        $artists = collect();
        $albums = collect();

        if ($query !== '') {
            $songs = Song::with(['artists', 'album', 'genre'])
                ->approved()
                ->where(function ($q) use ($query) {
                    $q->where('title', 'like', "%{$query}%")
                        ->orWhereHas('artists', fn ($artistQuery) => $artistQuery->where('name', 'like', "%{$query}%"))
                        ->orWhereHas('album', fn ($albumQuery) => $albumQuery->where('title', 'like', "%{$query}%"));
                })
                ->orderByDesc('play_count')
                ->limit(15)
                ->get();

            $artists = Artist::withCount(['songs' => fn ($q) => $q->approved()])
                ->where('name', 'like', "%{$query}%")
                ->limit(6)
                ->get();

            $albums = Album::with('artist:id,name,slug')
                ->where('title', 'like', "%{$query}%")
                ->limit(6)
                ->get();
        }

        $genres = Genre::orderBy('name')->get(['id', 'name', 'slug', 'color']);

        return Inertia::render('Search', [
            'filters' => [
                'q' => $query,
            ],
            'songs' => $songs,
            'artists' => $artists,
            'albums' => $albums,
            'genres' => $genres,
        ]);
    }
}