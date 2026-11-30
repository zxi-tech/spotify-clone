<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Song;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class SongModerationController extends Controller
{
    public function index(): Response
    {
        $pendingSongs = Song::with(['artists', 'album', 'genre', 'uploader:id,name,email'])
            ->where('status', 'pending')
            ->latest()
            ->get();

        $reviewedSongs = Song::with(['artists', 'uploader:id,name'])
            ->whereIn('status', ['approved', 'rejected'])
            ->latest('updated_at')
            ->limit(20)
            ->get();

        return Inertia::render('Admin/Songs/Moderation', [
            'pendingSongs' => $pendingSongs,
            'reviewedSongs' => $reviewedSongs,
        ]);
    }

    public function approve(Song $song): RedirectResponse
    {
        Gate::authorize('moderate', $song);

        $song->update(['status' => 'approved']);

        return back()->with('success', "Lagu \"{$song->title}\" telah disetujui.");
    }

    public function reject(Song $song): RedirectResponse
    {
        Gate::authorize('moderate', $song);

        $song->update(['status' => 'rejected']);

        return back()->with('success', "Lagu \"{$song->title}\" telah ditolak.");
    }
}