<?php

namespace App\Policies;

use App\Models\Playlist;
use App\Models\User;

class PlaylistPolicy
{
    /**
     * Determine whether the user (or guest) can view the playlist.
     */
    public function view(?User $user, Playlist $playlist): bool
    {
        if ($playlist->is_public) {
            return true;
        }

        return $user !== null && $user->id === $playlist->user_id;
    }

    /**
     * Determine whether the user can create a playlist.
     */
    public function create(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can update the playlist (rename, add/remove/reorder songs).
     */
    public function update(User $user, Playlist $playlist): bool
    {
        return $user->id === $playlist->user_id;
    }

    /**
     * Determine whether the user can delete the playlist.
     */
    public function delete(User $user, Playlist $playlist): bool
    {
        return $user->id === $playlist->user_id;
    }
}