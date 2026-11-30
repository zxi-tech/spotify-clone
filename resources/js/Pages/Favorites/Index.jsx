import { Head } from '@inertiajs/react';
import { Heart, Play } from 'lucide-react';
import SongRow from '../../Components/Music/SongRow';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function FavoritesIndex({ songs = [] }) {
    const { playSong } = usePlayer();

    return (
        <>
            <Head title="Liked Songs" />

            <div className="space-y-8 pb-8">
                {/* Banner */}
                <div className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-800 bg-gradient-to-b from-indigo-950/70 to-zinc-950 p-6 sm:flex-row sm:items-end sm:p-8">
                    <div className="flex h-44 w-44 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-400 text-zinc-950 shadow-2xl">
                        <Heart className="h-16 w-16 fill-current" />
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                            Collection
                        </span>
                        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                            Liked Songs
                        </h1>
                        <p className="mt-2 text-sm text-zinc-400">{songs.length} saved tracks</p>

                        {songs.length > 0 && (
                            <div className="mt-5">
                                <button
                                    type="button"
                                    onClick={() => playSong(songs[0], songs)}
                                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
                                >
                                    <Play className="h-4 w-4 fill-current" />
                                    Play Favorites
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
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                        You haven't liked any tracks yet. Click the heart icon on any track to save it here.
                    </div>
                )}
            </div>
        </>
    );
}