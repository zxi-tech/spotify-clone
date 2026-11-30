# PulseStream — Full-Stack Music Streaming Web Application

A modern, full-stack music streaming platform built with **Laravel 12**, **Inertia.js**, **React**, **Tailwind CSS**, and **MySQL**. Inspired by modern streaming platforms, this project demonstrates clean monolithic architecture, persistent SPA audio playback, relational database design, and role-based moderation workflows.

> **Disclaimer:** This project is an independent educational and portfolio application. It is not affiliated with Spotify and uses no proprietary branding or copyrighted audio assets.

---

## Key Features

### Music Discovery & Catalog
- **Curated Homepage:** Recently played tracks (for authenticated users), category browsing, recently added tracks, popular tracks ranked by play count, featured albums, and artist spotlights.
- **Multi-Entity Search:** Instant search across approved tracks, artists, and albums.
- **Dedicated Catalog Views:** Filter tracks by genre, inspect artist discographies, and stream complete albums.

### Persistent Global Audio Player
- **Zero-Interruption Playback:** Powered by Inertia.js Persistent Layouts and React Context API (`PlayerContext`) wrapping the HTML5 Audio API so playback continues seamlessly across page transitions.
- **Full Playback Controls:** Play/pause, next/previous track, interactive seek/progress bar, volume slider with mute toggle, repeat modes (`off`, `all`, `one`), and an interactive play queue drawer.
- **Play Analytics:** Automatically increments track `play_count` and records user `listening_histories` upon playback.

### Personal Library (Authenticated Users)
- **Playlist Management:** Create public or private playlists, edit playlist metadata, add/remove tracks, and reorder track positions (`position` pivot column).
- **Liked Songs (Favorites):** Toggle favorites from any track list with database-level duplicate prevention.
- **Listening History:** Chronological log of streamed tracks.

### Community Upload & Admin Moderation
- **Track Submission:** Authenticated users and admins can upload audio files (`.mp3`, `.wav`, `.ogg`, `.m4a`) and cover artwork with client-side automatic duration detection.
- **Approval Workflow:** Community uploads default to `pending` status and are protected by Laravel Policies (`SongPolicy`) so unapproved tracks cannot be accessed or streamed publicly until approved by an administrator.
- **Admin Catalog Management:** Full CRUD interfaces for managing artists, albums, genres, and track moderation.

---

## Tech Stack

- **Backend:** PHP 8.3, Laravel 12, Eloquent ORM, Laravel Policies & Middleware
- **Frontend:** React 18 (JavaScript), Inertia.js v2, Tailwind CSS, Lucide Icons, Vite
- **Database:** MySQL (Production/Local), SQLite In-Memory (Automated Testing)
- **Storage:** Laravel Public Disk (`storage/app/public`)

---

## Architecture & Database Design

### Architectural Highlights
- **Modern Monolith Pattern:** Uses Inertia.js to pair server-side routing, Form Request validation, and Policy authorization with a reactive component-based frontend—eliminating redundant REST API boilerplate while preserving SPA UX.
- **Thin Controllers & Encapsulated Queries:** Validation is isolated into Form Requests (`StoreSongRequest`), access control into Policies (`SongPolicy`, `PlaylistPolicy`), and reusable query filters into Eloquent Scopes (`Song::approved()`, `Song::popular()`, `Song::recent()`).
- **Database Integrity:** Enforces composite `UNIQUE` constraints on `artist_song`, `playlist_song`, and `favorites` to prevent duplicate entries at the MySQL level, alongside appropriate `CASCADE` and `SET NULL` foreign key behaviors.

### Entity Relationship Diagram (ERD)

```text
+---------------+       1:N       +---------------+       1:N       +---------------+
|    artists    |---------------->|    albums     |---------------->|     songs     |
+---------------+                 +---------------+                 +---------------+
        |                                                                ^  ^  ^
        | 1:N                                                            |  |  |
        v                                                                |  |  |
+---------------+       N:1                                              |  |  |
|  artist_song  |--------------------------------------------------------+  |  |
+---------------+                                                           |  |
                                                                            |  |
+---------------+       1:N                                                 |  |
|    genres     |-----------------------------------------------------------+  |
+---------------+                                                              |
                                                                               |
+---------------+       1:N (Uploader)                                         |
|     users     |--------------------------------------------------------------+
+---------------+
   |    |    |
   |    |    +------- 1:N -------> +---------------------+
   |    |                          | listening_histories |---- N:1 ---> (songs)
   |    |                          +---------------------+
   |    |
   |    +------------ 1:N -------> +---------------------+
   |                               |      favorites      |---- N:1 ---> (songs)
   |                               +---------------------+
   |
   +----------------- 1:N -------> +---------------+       1:N       +---------------+
                                   |   playlists   |---------------->| playlist_song |
                                   +---------------+                 +---------------+
                                                                             |
                                                                             +--- N:1 ---> (songs)