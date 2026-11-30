<?php

namespace App\Http\Controllers;

use App\Models\ListeningHistory;
use App\Models\Song;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class PlayTrackingController extends Controller
{
    public function __invoke(Request $request, Song $song): JsonResponse
    {
        Gate::authorize('view', $song);

        $song->increment('play_count');

        if ($user = $request->user()) {
            ListeningHistory::create([
                'user_id' => $user->id,
                'song_id' => $song->id,
                'played_at' => now(),
            ]);
        }

        return response()->json([
            'play_count' => $song->fresh()->play_count,
        ]);
    }
}