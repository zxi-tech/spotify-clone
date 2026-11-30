<?php

namespace App\Policies;

use App\Models\Song;
use App\Models\User;

class SongPolicy
{
    /**
     * Determine whether the user (or guest) can view/play the song.
     * Public users can only access approved songs.
     * Pending or rejected songs are visible only to the uploader and admins.
     */
    public function view(?User $user, Song $song): bool
    {
        if ($song->status === 'approved') {
            return true;
        }

        if (! $user) {
            return false;
        }

        return $user->isAdmin() || $user->id === $song->user_id;
    }

    /**
     * Determine whether the user can upload a song.
     */
    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can update the song metadata.
     */
    public function update(User $user, Song $song): bool
    {
        return $user->isAdmin() || $user->id === $song->user_id;
    }

    /**
     * Determine whether the user can delete the song.
     */
    public function delete(User $user, Song $song): bool
    {
        return $user->isAdmin() || $user->id === $song->user_id;
    }

    /**
     * Determine whether the user can approve or reject a submitted song.
     */
    public function moderate(User $user, Song $song): bool
    {
        return $user->isAdmin();
    }
}