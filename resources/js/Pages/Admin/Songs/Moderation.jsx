import { Head, router } from '@inertiajs/react';
import { Check, Clock, Music2, Pause, Play, X } from 'lucide-react';
import { formatDuration, usePlayer } from '../../../Contexts/PlayerContext';

export default function SongModeration({ pendingSongs = [], reviewedSongs = [] }) {
    const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();

    const handlePreview = (song) => {
        if (currentSong?.id === song.id) {
            togglePlay();
        } else {
            playSong(song, [song]);
        }
    };

    const handleApprove = (songId) => {
        router.patch(`/admin/songs/${songId}/approve`, {}, { preserveScroll: true });
    };

    const handleReject = (songId) => {
        router.patch(`/admin/songs/${songId}/reject`, {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Song Moderation" />

            <div className="space-y-8 pb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Song Moderation</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Review community-submitted tracks before making them available to the public.
                    </p>
                </div>

                {/* Pending Queue */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-amber-400" />
                        <h2 className="text-lg font-bold text-white">
                            Pending Approval ({pendingSongs.length})
                        </h2>
                    </div>

                    {pendingSongs.length > 0 ? (
                        <div className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-950/70">
                            {pendingSongs.map((song) => {
                                const isCurrent = currentSong?.id === song.id;

                                return (
                                    <div
                                        key={song.id}
                                        className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                                    >
                                        <div className="flex items-center gap-3.5 min-w-0">
                                            <button
                                                type="button"
                                                onClick={() => handlePreview(song)}
                                                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-emerald-400 hover:bg-zinc-700"
                                            >
                                                {isCurrent && isPlaying ? (
                                                    <Pause className="h-5 w-5 fill-current" />
                                                ) : (
                                                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                                                )}
                                            </button>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-white">
                                                    {song.title}
                                                </p>
                                                <p className="truncate text-xs text-zinc-400">
                                                    {song.artists?.map((a) => a.name).join(', ')} •{' '}
                                                    {formatDuration(song.duration)}
                                                </p>
                                                <p className="mt-0.5 text-[11px] text-zinc-500">
                                                    Uploaded by {song.uploader?.name} (
                                                    {song.uploader?.email})
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 self-end sm:self-center">
                                            <button
                                                type="button"
                                                onClick={() => handleApprove(song.id)}
                                                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
                                            >
                                                <Check className="h-4 w-4" />
                                                Approve
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleReject(song.id)}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/20"
                                            >
                                                <X className="h-4 w-4" />
                                                Reject
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-zinc-800 p-10 text-center text-sm text-zinc-500">
                            All caught up! No tracks waiting for moderation.
                        </div>
                    )}
                </section>

                {/* Recently Reviewed */}
                {reviewedSongs.length > 0 && (
                    <section className="space-y-4">
                        <h2 className="text-lg font-bold text-white">Recently Reviewed</h2>
                        <div className="divide-y divide-zinc-800/60 rounded-2xl border border-zinc-800 bg-zinc-950/40">
                            {reviewedSongs.map((song) => (
                                <div
                                    key={song.id}
                                    className="flex items-center justify-between gap-4 px-4 py-3"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <Music2 className="h-4 w-4 flex-shrink-0 text-zinc-500" />
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium text-zinc-200">
                                                {song.title}
                                            </p>
                                            <p className="truncate text-xs text-zinc-500">
                                                {song.artists?.map((a) => a.name).join(', ')} • by{' '}
                                                {song.uploader?.name}
                                            </p>
                                        </div>
                                    </div>

                                    <span
                                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                                            song.status === 'approved'
                                                ? 'bg-emerald-500/15 text-emerald-400'
                                                : 'bg-rose-500/15 text-rose-400'
                                        }`}
                                    >
                                        {song.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}