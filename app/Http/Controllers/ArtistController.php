<?php

namespace App\Http\Controllers;

use App\Models\Artist;
use Inertia\Inertia;
use Inertia\Response;

class ArtistController extends Controller
{
    public function index(): Response
    {
        $artists = Artist::withCount(['songs' => fn ($query) => $query->approved()])
            ->orderBy('name')
            ->paginate(18);

        return Inertia::render('Artists/Index', [
            'artists' => $artists,
        ]);
    }

    public function show(Artist $artist): Response
    {
        $songs = $artist->songs()
            ->with(['artists', 'album', 'genre'])
            ->approved()
            ->orderByDesc('play_count')
            ->get();

        $albums = $artist->albums()
            ->withCount(['songs' => fn ($query) => $query->approved()])
            ->get();

        return Inertia::render('Artists/Show', [
            'artist' => $artist,
            'songs' => $songs,
            'albums' => $albums,
        ]);
    }
}