<?php

namespace Tests\Feature;

use App\Models\Artist;
use App\Models\Genre;
use App\Models\Playlist;
use App\Models\Song;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class MusicStreamingPlatformTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_can_view_approved_songs_but_cannot_access_pending_songs(): void
    {
        $uploader = User::factory()->create();

        $approvedSong = Song::create([
            'user_id' => $uploader->id,
            'title' => 'Approved Track',
            'slug' => 'approved-track',
            'audio_path' => 'songs/audio/approved.mp3',
            'duration' => 180,
            'status' => 'approved',
        ]);

        $pendingSong = Song::create([
            'user_id' => $uploader->id,
            'title' => 'Pending Track',
            'slug' => 'pending-track',
            'audio_path' => 'songs/audio/pending.mp3',
            'duration' => 180,
            'status' => 'pending',
        ]);

        $this->get(route('songs.show', $approvedSong))->assertOk();
        $this->get(route('songs.show', $pendingSong))->assertForbidden();
        $this->postJson(route('songs.play', $pendingSong))->assertForbidden();
    }

    public function test_user_upload_defaults_to_pending_and_admin_can_approve(): void
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'user']);
        $admin = User::factory()->create(['role' => 'admin']);
        $artist = Artist::create(['name' => 'Test Artist', 'slug' => 'test-artist']);
        $genre = Genre::create(['name' => 'Electronic', 'slug' => 'electronic', 'color' => '#1E3264']);

        // Regular user uploads a song
        $response = $this->actingAs($user)->post(route('songs.store'), [
            'title' => 'Community Upload',
            'genre_id' => $genre->id,
            'artist_ids' => [$artist->id],
            'audio' => UploadedFile::fake()->create('track.mp3', 1024, 'audio/mpeg'),
            'duration' => 200,
        ]);

        $response->assertRedirect(route('songs.index'));

        $song = Song::where('title', 'Community Upload')->firstOrFail();
        $this->assertEquals('pending', $song->status);
        Storage::disk('public')->assertExists($song->audio_path);

        // Regular user cannot access admin moderation route
        $this->actingAs($user)
            ->patch(route('admin.songs.approve', $song))
            ->assertForbidden();

        // Admin approves the song
        $this->actingAs($admin)
            ->patch(route('admin.songs.approve', $song))
            ->assertRedirect();

        $this->assertEquals('approved', $song->fresh()->status);
        $this->get(route('songs.show', $song))->assertOk();
    }

    public function test_playlist_prevents_duplicate_songs_and_supports_reordering(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();

        $songA = Song::create([
            'user_id' => $owner->id,
            'title' => 'Song A',
            'slug' => 'song-a',
            'audio_path' => 'songs/audio/a.mp3',
            'duration' => 120,
            'status' => 'approved',
        ]);

        $songB = Song::create([
            'user_id' => $owner->id,
            'title' => 'Song B',
            'slug' => 'song-b',
            'audio_path' => 'songs/audio/b.mp3',
            'duration' => 150,
            'status' => 'approved',
        ]);

        $playlist = Playlist::create([
            'user_id' => $owner->id,
            'name' => 'Coding Session',
            'is_public' => true,
        ]);

        // Add Song A and Song B
        $this->actingAs($owner)->post(route('playlists.songs.add', $playlist), ['song_id' => $songA->id]);
        $this->actingAs($owner)->post(route('playlists.songs.add', $playlist), ['song_id' => $songB->id]);

        // Attempt adding duplicate Song A
        $this->actingAs($owner)
            ->post(route('playlists.songs.add', $playlist), ['song_id' => $songA->id])
            ->assertSessionHas('error');

        $this->assertEquals(2, $playlist->songs()->count());

        // Reorder: put Song B first, Song A second
        $this->actingAs($owner)
            ->patch(route('playlists.songs.reorder', $playlist), [
                'song_ids' => [$songB->id, $songA->id],
            ])
            ->assertRedirect();

        $orderedIds = $playlist->songs()->pluck('songs.id')->all();
        $this->assertEquals([$songB->id, $songA->id], $orderedIds);

        // Another user cannot update or delete owner's playlist
        $this->actingAs($otherUser)
            ->delete(route('playlists.destroy', $playlist))
            ->assertForbidden();
    }

    public function test_play_tracking_increments_play_count_and_records_listening_history(): void
    {
        $user = User::factory()->create();
        $song = Song::create([
            'user_id' => $user->id,
            'title' => 'Tracked Song',
            'slug' => 'tracked-song',
            'audio_path' => 'songs/audio/tracked.mp3',
            'duration' => 210,
            'play_count' => 0,
            'status' => 'approved',
        ]);

        $this->actingAs($user)
            ->postJson(route('songs.play', $song))
            ->assertOk()
            ->assertJson(['play_count' => 1]);

        $this->assertDatabaseHas('listening_histories', [
            'user_id' => $user->id,
            'song_id' => $song->id,
        ]);
    }
}