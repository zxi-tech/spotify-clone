import { Head } from '@inertiajs/react';
import { Mic2, Play } from 'lucide-react';
import AlbumCard from '../../Components/Music/AlbumCard';
import SongRow from '../../Components/Music/SongRow';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function ArtistShow({ artist, songs = [], albums = [] }) {
    const { playSong } = usePlayer();

    return (
        <>
            <Head title={artist.name} />

            <div className="space-y-8 pb-8">
                {/* Artist Header */}
                <div className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-800/70 to-zinc-950 p-6 sm:flex-row sm:items-end sm:p-8">
                    <div className="h-40 w-40 flex-shrink-0 overflow-hidden rounded-full border-2 border-zinc-700 bg-zinc-800 shadow-2xl">
                        {artist.image_url ? (
                            <img
                                src={artist.image_url}
                                alt={artist.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-zinc-500">
                                <Mic2 className="h-14 w-14" />
                            </div>
                        )}
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                            Artist
                        </span>
                        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                            {artist.name}
                        </h1>
                        {artist.bio && (
                            <p className="mt-2 max-w-2xl text-sm text-zinc-400">{artist.bio}</p>
                        )}

                        {songs.length > 0 && (
                            <div className="mt-5">
                                <button
                                    type="button"
                                    onClick={() => playSong(songs[0], songs)}
                                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
                                >
                                    <Play className="h-4 w-4 fill-current" />
                                    Play Popular
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Artist Songs */}
                <section>
                    <h2 className="mb-4 text-lg font-bold text-white">Tracks</h2>
                    {songs.length > 0 ? (
                        <div className="divide-y divide-zinc-800/40 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-2">
                            {songs.map((song, idx) => (
                                <SongRow key={song.id} song={song} index={idx} songList={songs} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-500">
                            No tracks published by this artist yet.
                        </div>
                    )}
                </section>

                {/* Artist Albums */}
                {albums.length > 0 && (
                    <section>
                        <h2 className="mb-4 text-lg font-bold text-white">Discography</h2>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                            {albums.map((album) => (
                                <AlbumCard key={album.id} album={album} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}