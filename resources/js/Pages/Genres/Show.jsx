import { Head, Link } from '@inertiajs/react';
import { Play } from 'lucide-react';
import SongRow from '../../Components/Music/SongRow';
import Pagination from '../../Components/UI/Pagination';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function GenreShow({ genre, songs, allGenres = [] }) {
    const { playSong } = usePlayer();
    const songList = songs.data || [];

    return (
        <>
            <Head title={`${genre.name} Music`} />

            <div className="space-y-8 pb-8">
                {/* Genre Banner */}
                <div
                    style={{ backgroundColor: genre.color || '#1E3264' }}
                    className="rounded-2xl p-6 sm:p-8"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                        Category
                    </span>
                    <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                        {genre.name}
                    </h1>

                    {songList.length > 0 && (
                        <button
                            type="button"
                            onClick={() => playSong(songList[0], songList)}
                            className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-zinc-900"
                        >
                            <Play className="h-4 w-4 fill-current" />
                            Play {genre.name}
                        </button>
                    )}
                </div>

                {/* Quick Genre Switcher */}
                {allGenres.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {allGenres.map((item) => (
                            <Link
                                key={item.id}
                                href={`/genres/${item.slug}`}
                                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                                    item.id === genre.id
                                        ? 'bg-emerald-500 text-zinc-950'
                                        : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-600'
                                }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}

                {/* Songs List */}
                {songList.length > 0 ? (
                    <div className="divide-y divide-zinc-800/40 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-2">
                        {songList.map((song, idx) => (
                            <SongRow key={song.id} song={song} index={idx} songList={songList} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                        No approved tracks in {genre.name} yet.
                    </div>
                )}

                <Pagination links={songs.links} />
            </div>
        </>
    );
}