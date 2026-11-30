<?php

namespace App\Http\Controllers;

use App\Models\Album;
use Inertia\Inertia;
use Inertia\Response;

class AlbumController extends Controller
{
    public function index(): Response
    {
        $albums = Album::with('artist:id,name,slug')
            ->withCount(['songs' => fn ($query) => $query->approved()])
            ->latest()
            ->paginate(18);

        return Inertia::render('Albums/Index', [
            'albums' => $albums,
        ]);
    }

    public function show(Album $album): Response
    {
        $album->load('artist:id,name,slug,image_path');

        $songs = $album->songs()
            ->with(['artists', 'album', 'genre'])
            ->approved()
            ->orderBy('id')
            ->get();

        return Inertia::render('Albums/Show', [
            'album' => $album,
            'songs' => $songs,
        ]);
    }
}