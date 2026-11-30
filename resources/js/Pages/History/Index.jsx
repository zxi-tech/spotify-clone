import { Head } from '@inertiajs/react';
import { History, Play } from 'lucide-react';
import SongRow from '../../Components/Music/SongRow';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function HistoryIndex({ histories = [] }) {
    const { playSong } = usePlayer();
    const songs = histories.map((entry) => entry.song);

    const formatPlayedAt = (isoString) => {
        if (!isoString) return '';
        const date = new Date(isoString);
        return date.toLocaleString([], {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <>
            <Head title="Listening History" />

            <div className="space-y-6 pb-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-800 text-emerald-400">
                            <History className="h-5 w-5" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Listening History</h1>
                            <p className="text-sm text-zinc-400">
                                Your recently streamed tracks in chronological order.
                            </p>
                        </div>
                    </div>

                    {songs.length > 0 && (
                        <button
                            type="button"
                            onClick={() => playSong(songs[0], songs)}
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
                        >
                            <Play className="h-4 w-4 fill-current" />
                            Play History
                        </button>
                    )}
                </div>

                {histories.length > 0 ? (
                    <div className="divide-y divide-zinc-800/40 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-2">
                        {histories.map((entry, idx) => (
                            <SongRow
                                key={entry.id}
                                song={entry.song}
                                index={idx}
                                songList={songs}
                                rightSlot={
                                    <span className="hidden text-[11px] text-zinc-500 sm:inline">
                                        {formatPlayedAt(entry.played_at)}
                                    </span>
                                }
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                        Your listening history is empty. Play any track to start recording your activity.
                    </div>
                )}
            </div>
        </>
    );
}