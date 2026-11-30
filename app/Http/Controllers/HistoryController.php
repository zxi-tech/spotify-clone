<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HistoryController extends Controller
{
    public function index(Request $request): Response
    {
        $histories = $request->user()
            ->listeningHistories()
            ->with(['song' => function ($query) {
                $query->with(['artists', 'album', 'genre'])->approved();
            }])
            ->limit(50)
            ->get()
            ->filter(fn ($entry) => $entry->song !== null)
            ->values();

        return Inertia::render('History/Index', [
            'histories' => $histories,
        ]);
    }
}