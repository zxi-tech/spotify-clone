import { Link } from '@inertiajs/react';
import { Music2, Pause, Play } from 'lucide-react';
import { usePlayer } from '../../Contexts/PlayerContext';

export default function SongCard({ song, songList = [] }) {
    const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
    const isCurrent = currentSong?.id === song.id;

    const handlePlayClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isCurrent) {
            togglePlay();
        } else {
            playSong(song, songList.length > 0 ? songList : [song]);
        }
    };

    return (
        <div className="group relative flex flex-col rounded-xl border border-zinc-800/60 bg-zinc-900/60 p-3.5 transition-all hover:border-zinc-700 hover:bg-zinc-800/70">
            <div className="relative mb-3.5 aspect-square w-full overflow-hidden rounded-lg bg-zinc-800 shadow-md">
                {song.cover_url ? (
                    <img
                        src={song.cover_url}
                        alt={song.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900 text-zinc-500">
                        <Music2 className="h-10 w-10" />
                    </div>
                )}

                <button
                    type="button"
                    onClick={handlePlayClick}
                    aria-label={isCurrent && isPlaying ? 'Pause' : 'Play'}
                    className={`absolute bottom-2.5 right-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 shadow-lg transition-all duration-200 hover:scale-105 hover:bg-emerald-400 ${
                        isCurrent
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
                    }`}
                >
                    {isCurrent && isPlaying ? (
                        <Pause className="h-5 w-5 fill-current" />
                    ) : (
                        <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                    )}
                </button>
            </div>

            <Link
                href={`/songs/${song.slug}`}
                className={`truncate text-sm font-semibold transition hover:underline ${
                    isCurrent ? 'text-emerald-400' : 'text-zinc-100'
                }`}
            >
                {song.title}
            </Link>

            <p className="mt-1 truncate text-xs text-zinc-400">
                {song.artists && song.artists.length > 0
                    ? song.artists.map((artist, idx) => (
                          <span key={artist.id}>
                              <Link
                                  href={`/artists/${artist.slug}`}
                                  className="hover:text-zinc-200 hover:underline"
                              >
                                  {artist.name}
                              </Link>
                              {idx < song.artists.length - 1 ? ', ' : ''}
                          </span>
                      ))
                    : 'Unknown Artist'}
            </p>
        </div>
    );
}