import { Head, Link } from '@inertiajs/react';
import { Clock, Disc3, Headphones, Music2, Pause, Play, Tag, User } from 'lucide-react';
import SongActions from '../../Components/Music/SongActions';
import { formatDuration, usePlayer } from '../../Contexts/PlayerContext';

export default function SongShow({ song }) {
    const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
    const isCurrent = currentSong?.id === song.id;

    const handlePlay = () => {
        if (isCurrent) {
            togglePlay();
        } else {
            playSong(song, [song]);
        }
    };

    return (
        <>
            <Head title={song.title} />

            <div className="space-y-8 pb-8">
                {/* Header Card */}
                <div className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-800/70 to-zinc-950 p-6 sm:flex-row sm:items-end sm:p-8">
                    <div className="h-48 w-48 flex-shrink-0 overflow-hidden rounded-xl border border-zinc-700/60 bg-zinc-800 shadow-2xl">
                        {song.cover_url ? (
                            <img
                                src={song.cover_url}
                                alt={song.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-zinc-500">
                                <Music2 className="h-16 w-16" />
                            </div>
                        )}
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                            Track
                        </span>
                        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            {song.title}
                        </h1>

                        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-300 sm:justify-start">
                            {song.artists?.map((artist, idx) => (
                                <span key={artist.id}>
                                    <Link
                                        href={`/artists/${artist.slug}`}
                                        className="font-semibold text-white hover:underline"
                                    >
                                        {artist.name}
                                    </Link>
                                    {idx < song.artists.length - 1 ? ', ' : ''}
                                </span>
                            ))}
                            <span className="text-zinc-600">•</span>
                            <span className="inline-flex items-center gap-1 text-zinc-400">
                                <Clock className="h-3.5 w-3.5" />
                                {formatDuration(song.duration)}
                            </span>
                            <span className="text-zinc-600">•</span>
                            <span className="inline-flex items-center gap-1 text-zinc-400">
                                <Headphones className="h-3.5 w-3.5" />
                                {song.play_count} plays
                            </span>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                            <button
                                type="button"
                                onClick={handlePlay}
                                className="inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-7 py-3 text-sm font-bold text-zinc-950 shadow-lg transition hover:scale-105 hover:bg-emerald-400"
                            >
                                {isCurrent && isPlaying ? (
                                    <>
                                        <Pause className="h-5 w-5 fill-current" />
                                        Pause
                                    </>
                                ) : (
                                    <>
                                        <Play className="h-5 w-5 fill-current" />
                                        Play Track
                                    </>
                                )}
                            </button>

                            <div className="rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1.5">
                                <SongActions song={song} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Track Details Grid */}
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                            <Disc3 className="h-4 w-4 text-emerald-400" />
                            Album
                        </div>
                        <div className="mt-2 text-sm font-semibold text-white">
                            {song.album ? (
                                <Link
                                    href={`/albums/${song.album.slug}`}
                                    className="hover:text-emerald-400 hover:underline"
                                >
                                    {song.album.title}
                                </Link>
                            ) : (
                                <span className="text-zinc-400">Single Release</span>
                            )}
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                            <Tag className="h-4 w-4 text-emerald-400" />
                            Genre
                        </div>
                        <div className="mt-2 text-sm font-semibold text-white">
                            {song.genre ? (
                                <Link
                                    href={`/genres/${song.genre.slug}`}
                                    className="hover:text-emerald-400 hover:underline"
                                >
                                    {song.genre.name}
                                </Link>
                            ) : (
                                <span className="text-zinc-400">Uncategorized</span>
                            )}
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                            <User className="h-4 w-4 text-emerald-400" />
                            Uploaded By
                        </div>
                        <p className="mt-2 text-sm font-semibold text-white">
                            {song.uploader?.name || 'Community Member'}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}