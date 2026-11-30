<?php

use App\Http\Controllers\Admin\AlbumController as AdminAlbumController;
use App\Http\Controllers\Admin\ArtistController as AdminArtistController;
use App\Http\Controllers\Admin\GenreController as AdminGenreController;
use App\Http\Controllers\Admin\SongModerationController;
use App\Http\Controllers\AlbumController;
use App\Http\Controllers\ArtistController;
use App\Http\Controllers\AudioStreamController;
use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\GenreController;
use App\Http\Controllers\HistoryController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PlaylistController;
use App\Http\Controllers\PlayTrackingController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\SongController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public Discovery & Music Library Routes
Route::get('/', HomeController::class)->name('home');
Route::get('/search', SearchController::class)->name('search');

Route::get('/songs', [SongController::class, 'index'])->name('songs.index');
Route::get('/songs/{song:slug}', [SongController::class, 'show'])->name('songs.show');
Route::get('/stream/{song:slug}', AudioStreamController::class)->name('songs.stream');
Route::post('/songs/{song}/play', PlayTrackingController::class)->name('songs.play');

Route::get('/artists', [ArtistController::class, 'index'])->name('artists.index');
Route::get('/artists/{artist:slug}', [ArtistController::class, 'show'])->name('artists.show');

Route::get('/albums', [AlbumController::class, 'index'])->name('albums.index');
Route::get('/albums/{album:slug}', [AlbumController::class, 'show'])->name('albums.show');

Route::get('/genres/{genre:slug}', [GenreController::class, 'show'])->name('genres.show');

Route::get('/dashboard', function (Request $request) {
    if ($request->user()?->isAdmin()) {
        return redirect()->route('admin.songs.moderation');
    }

    return redirect()->route('home');
})->middleware(['auth', 'verified'])->name('dashboard');

// Authenticated Listener Routes
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Playlists
    Route::get('/playlists', [PlaylistController::class, 'index'])->name('playlists.index');
    Route::post('/playlists', [PlaylistController::class, 'store'])->name('playlists.store');
    Route::get('/playlists/{playlist}', [PlaylistController::class, 'show'])->name('playlists.show');
    Route::patch('/playlists/{playlist}', [PlaylistController::class, 'update'])->name('playlists.update');
    Route::delete('/playlists/{playlist}', [PlaylistController::class, 'destroy'])->name('playlists.destroy');
    Route::post('/playlists/{playlist}/songs', [PlaylistController::class, 'addSong'])->name('playlists.songs.add');
    Route::delete('/playlists/{playlist}/songs/{song}', [PlaylistController::class, 'removeSong'])->name('playlists.songs.remove');
    Route::patch('/playlists/{playlist}/reorder', [PlaylistController::class, 'reorderSongs'])->name('playlists.songs.reorder');

    // Favorites
    Route::get('/favorites', [FavoriteController::class, 'index'])->name('favorites.index');
    Route::post('/favorites/{song}/toggle', [FavoriteController::class, 'toggle'])->name('favorites.toggle');

    // Listening History
    Route::get('/history', [HistoryController::class, 'index'])->name('history.index');
});

// Admin Only Routes
Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/upload', [SongController::class, 'create'])->name('songs.create');
    Route::post('/songs', [SongController::class, 'store'])->name('songs.store');
    Route::delete('/songs/{song:slug}', [SongController::class, 'destroy'])->name('songs.destroy');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/songs/moderation', [SongModerationController::class, 'index'])->name('songs.moderation');
        Route::patch('/songs/{song}/approve', [SongModerationController::class, 'approve'])->name('songs.approve');
        Route::patch('/songs/{song}/reject', [SongModerationController::class, 'reject'])->name('songs.reject');

        Route::resource('artists', AdminArtistController::class)->except(['create', 'show', 'edit']);
        Route::resource('albums', AdminAlbumController::class)->except(['create', 'show', 'edit']);
        Route::resource('genres', AdminGenreController::class)->except(['create', 'show', 'edit']);
    });
});

require __DIR__.'/auth.php';