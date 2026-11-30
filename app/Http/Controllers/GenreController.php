<?php

namespace App\Http\Controllers;

use App\Models\Genre;
use Inertia\Inertia;
use Inertia\Response;

class GenreController extends Controller
{
    public function show(Genre $genre): Response
    {
        $songs = $genre->songs()
            ->with(['artists', 'album', 'genre'])
            ->approved()
            ->orderByDesc('play_count')
            ->paginate(20);

        $allGenres = Genre::orderBy('name')->get(['id', 'name', 'slug', 'color']);

        return Inertia::render('Genres/Show', [
            'genre' => $genre,
            'songs' => $songs,
            'allGenres' => $allGenres,
        ]);
    }
}