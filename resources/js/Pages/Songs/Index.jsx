import { Head, Link, usePage } from '@inertiajs/react';
import { Play, UploadCloud } from 'lucide-react';
import SongRow from '../../Components/Music/SongRow';
import Pagination from '../../Components/UI/Pagination';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function SongsIndex({ songs }) {
    const { props } = usePage();
    const user = props.auth?.user;
    const { playSong } = usePlayer();
    const songList = songs.data || [];

    return (
        <>
            <Head title="All Tracks" />

            <div className="space-y-6 pb-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white">All Tracks</h1>
                        <p className="mt-1 text-sm text-zinc-400">
                            Explore all approved tracks available on the platform.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        {songList.length > 0 && (
                            <button
                                type="button"
                                onClick={() => playSong(songList[0], songList)}
                                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
                            >
                                <Play className="h-4 w-4 fill-current" />
                                Play All
                            </button>
                        )}
                        {user?.is_admin && (
                            <Link
                                href="/upload"
                                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-500 hover:text-white"
                            >
                                <UploadCloud className="h-4 w-4 text-emerald-400" />
                                Upload Track
                            </Link>
                        )}
                    </div>
                </div>

                {songList.length > 0 ? (
                    <div className="divide-y divide-zinc-800/40 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-2">
                        {songList.map((song, idx) => (
                            <SongRow key={song.id} song={song} index={idx} songList={songList} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                        No approved tracks available yet.
                    </div>
                )}

                <Pagination links={songs.links} />
            </div>
        </>
    );
}