import { Head, router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowUp,
    Check,
    Edit3,
    ListMusic,
    Play,
    Trash2,
    X,
} from 'lucide-react';
import { useState } from 'react';
import SongRow from '../../Components/Music/SongRow';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function PlaylistShow({ playlist, songs = [] }) {
    const { props } = usePage();
    const user = props.auth?.user;
    const isOwner = user && user.id === playlist.user_id;
    const { playSong } = usePlayer();

    const [editing, setEditing] = useState(false);

    const { data, setData, patch, processing, errors } = useForm({
        name: playlist.name,
        description: playlist.description || '',
        is_public: playlist.is_public,
    });

    const handleUpdate = (e) => {
        e.preventDefault();
        patch(`/playlists/${playlist.id}`, {
            onSuccess: () => setEditing(false),
        });
    };

    const handleDeletePlaylist = () => {
        if (confirm(`Delete playlist "${playlist.name}"?`)) {
            router.delete(`/playlists/${playlist.id}`);
        }
    };

    const handleRemoveSong = (songId) => {
        router.delete(`/playlists/${playlist.id}/songs/${songId}`, {
            preserveScroll: true,
        });
    };

    const handleMoveSong = (index, direction) => {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= songs.length) return;

        const reordered = [...songs];
        const [movedItem] = reordered.splice(index, 1);
        reordered.splice(targetIndex, 0, movedItem);

        router.patch(
            `/playlists/${playlist.id}/reorder`,
            { song_ids: reordered.map((s) => s.id) },
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title={playlist.name} />

            <div className="space-y-8 pb-8">
                {/* Playlist Banner */}
                <div className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-800 bg-gradient-to-b from-emerald-950/60 to-zinc-950 p-6 sm:flex-row sm:items-end sm:p-8">
                    <div className="flex h-44 w-44 flex-shrink-0 items-center justify-center rounded-2xl border border-zinc-700/60 bg-gradient-to-br from-emerald-600/30 to-zinc-900 text-emerald-400 shadow-2xl">
                        <ListMusic className="h-16 w-16" />
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                            Playlist
                        </span>

                        {!editing ? (
                            <>
                                <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                                    {playlist.name}
                                </h1>
                                {playlist.description && (
                                    <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                                        {playlist.description}
                                    </p>
                                )}
                                <p className="mt-2 text-xs text-zinc-400">
                                    Created by{' '}
                                    <span className="font-semibold text-zinc-200">
                                        {playlist.user?.name}
                                    </span>{' '}
                                    • {songs.length} tracks
                                </p>

                                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                                    {songs.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => playSong(songs[0], songs)}
                                            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
                                        >
                                            <Play className="h-4 w-4 fill-current" />
                                            Play Playlist
                                        </button>
                                    )}

                                    {isOwner && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setEditing(true)}
                                                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-zinc-500"
                                            >
                                                <Edit3 className="h-3.5 w-3.5" />
                                                Edit Details
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleDeletePlaylist}
                                                className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/20"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                                Delete
                                            </button>
                                        </>
                                    )}
                                </div>
                            </>
                        ) : (
                            <form onSubmit={handleUpdate} className="mt-3 max-w-lg space-y-3 text-left">
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-white focus:border-emerald-500 focus:outline-none"
                                />
                                {errors.name && (
                                    <p className="text-xs text-rose-400">{errors.name}</p>
                                )}
                                <textarea
                                    rows={2}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Playlist description..."
                                    className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                                />
                                <div className="flex items-center gap-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-4 py-1.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
                                    >
                                        <Check className="h-3.5 w-3.5" />
                                        Save
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setEditing(false)}
                                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>

                {/* Playlist Tracklist with Reorder & Remove Controls */}
                {songs.length > 0 ? (
                    <div className="divide-y divide-zinc-800/40 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-2">
                        {songs.map((song, idx) => (
                            <SongRow
                                key={song.id}
                                song={song}
                                index={idx}
                                songList={songs}
                                rightSlot={
                                    isOwner && (
                                        <div className="flex items-center gap-1 border-l border-zinc-800 pl-2">
                                            <button
                                                type="button"
                                                onClick={() => handleMoveSong(idx, -1)}
                                                disabled={idx === 0}
                                                title="Move up"
                                                className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-25"
                                            >
                                                <ArrowUp className="h-3.5 w-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleMoveSong(idx, 1)}
                                                disabled={idx === songs.length - 1}
                                                title="Move down"
                                                className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-25"
                                            >
                                                <ArrowDown className="h-3.5 w-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveSong(song.id)}
                                                title="Remove from playlist"
                                                className="rounded p-1 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    )
                                }
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                        This playlist is empty. Click the "+" button next to any track to add songs here.
                    </div>
                )}
            </div>
        </>
    );
}