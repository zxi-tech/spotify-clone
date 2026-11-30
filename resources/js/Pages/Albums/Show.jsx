import { Head, Link } from '@inertiajs/react';
import { Disc3, Play } from 'lucide-react';
import SongRow from '../../Components/Music/SongRow';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function AlbumShow({ album, songs = [] }) {
    const { playSong } = usePlayer();

    return (
        <>
            <Head title={album.title} />

            <div className="space-y-8 pb-8">
                {/* Album Banner */}
                <div className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-800/70 to-zinc-950 p-6 sm:flex-row sm:items-end sm:p-8">
                    <div className="h-44 w-44 flex-shrink-0 overflow-hidden rounded-xl border border-zinc-700/60 bg-zinc-800 shadow-2xl">
                        {album.cover_url ? (
                            <img
                                src={album.cover_url}
                                alt={album.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-zinc-500">
                                <Disc3 className="h-14 w-14" />
                            </div>
                        )}
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                            Album
                        </span>
                        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                            {album.title}
                        </h1>
                        <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-400 sm:justify-start">
                            {album.artist && (
                                <Link
                                    href={`/artists/${album.artist.slug}`}
                                    className="font-semibold text-white hover:underline"
                                >
                                    {album.artist.name}
                                </Link>
                            )}
                            {album.release_year && (
                                <>
                                    <span>•</span>
                                    <span>{album.release_year}</span>
                                </>
                            )}
                            <span>•</span>
                            <span>{songs.length} tracks</span>
                        </div>

                        {songs.length > 0 && (
                            <div className="mt-5">
                                <button
                                    type="button"
                                    onClick={() => playSong(songs[0], songs)}
                                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
                                >
                                    <Play className="h-4 w-4 fill-current" />
                                    Play Album
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Tracklist */}
                {songs.length > 0 ? (
                    <div className="divide-y divide-zinc-800/40 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-2">
                        {songs.map((song, idx) => (
                            <SongRow key={song.id} song={song} index={idx} songList={songs} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-10 text-center text-sm text-zinc-500">
                        This album has no approved tracks yet.
                    </div>
                )}
            </div>
        </>
    );
}