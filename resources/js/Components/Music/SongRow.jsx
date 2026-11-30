import { Link } from '@inertiajs/react';
import { Music2, Pause, Play } from 'lucide-react';
import { formatDuration, usePlayer } from '../../Contexts/PlayerContext';
import SongActions from './SongActions';

export default function SongRow({ song, index, songList = [], rightSlot = null }) {
    const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
    const isCurrent = currentSong?.id === song.id;

    const handlePlay = () => {
        if (isCurrent) {
            togglePlay();
        } else {
            playSong(song, songList.length > 0 ? songList : [song]);
        }
    };

    return (
        <div
            className={`group flex items-center gap-3.5 rounded-xl px-3 py-2.5 transition-all duration-150 ${
                isCurrent
                    ? 'bg-[#C6A875]/[0.12] shadow-[inset_0_0_0_1px_rgba(198,168,117,0.35)]'
                    : 'hover:bg-[#111111]/75'
            }`}
        >
            {/* Track Number / Animated Equalizer / Play Trigger */}
            <div className="flex w-7 flex-shrink-0 items-center justify-center">
                <button
                    type="button"
                    onClick={handlePlay}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#F5F0E8]/60 hover:text-[#F5F0E8]"
                >
                    {isCurrent && isPlaying ? (
                        <>
                            <div className="flex h-3.5 items-end gap-0.5 group-hover:hidden">
                                <span className="h-3 w-0.5 rounded-full bg-[#C6A875] animate-eq-1" />
                                <span className="h-3 w-0.5 rounded-full bg-[#C6A875] animate-eq-2" />
                                <span className="h-3 w-0.5 rounded-full bg-[#C6A875] animate-eq-3" />
                            </div>
                            <Pause className="hidden h-3.5 w-3.5 fill-current text-[#C6A875] group-hover:block" />
                        </>
                    ) : (
                        <>
                            <span
                                className={`font-mono text-xs tabular-nums group-hover:hidden ${
                                    isCurrent ? 'font-bold text-[#C6A875]' : 'text-[#F5F0E8]/45'
                                }`}
                            >
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <Play className="hidden h-3.5 w-3.5 fill-current text-[#F5F0E8] group-hover:block" />
                        </>
                    )}
                </button>
            </div>

            {/* Cover Thumbnail */}
            <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-md border border-[#F5F0E8]/[0.1] bg-[#111111]">
                {song.cover_url ? (
                    <img
                        src={song.cover_url}
                        alt={song.title}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#F5F0E8]/35">
                        <Music2 className="h-4 w-4" />
                    </div>
                )}
            </div>

            {/* Title & Artists */}
            <div className="min-w-0 flex-1">
                <Link
                    href={`/songs/${song.slug}`}
                    className={`block truncate text-[13px] font-semibold transition-colors hover:underline ${
                        isCurrent ? 'text-[#C6A875]' : 'text-[#F5F0E8]'
                    }`}
                >
                    {song.title}
                </Link>
                <p className="truncate text-[11px] text-[#F5F0E8]/60">
                    {song.artists && song.artists.length > 0
                        ? song.artists.map((artist, idx) => (
                              <span key={artist.id}>
                                  <Link
                                      href={`/artists/${artist.slug}`}
                                      className="hover:text-[#F5F0E8] hover:underline"
                                  >
                                      {artist.name}
                                  </Link>
                                  {idx < song.artists.length - 1 ? ', ' : ''}
                              </span>
                          ))
                        : 'Unknown Artist'}
                </p>
            </div>

            {/* Album / Project */}
            <div className="hidden w-1/4 truncate text-xs text-[#F5F0E8]/60 md:block">
                {song.album ? (
                    <Link
                        href={`/albums/${song.album.slug}`}
                        className="hover:text-[#F5F0E8] hover:underline"
                    >
                        {song.album.title}
                    </Link>
                ) : (
                    <span className="text-[#F5F0E8]/35">Master Single</span>
                )}
            </div>

            {/* Audiophile Bitrate Badge */}
            <div className="hidden lg:block">
                <span
                    className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-tight ${
                        isCurrent
                            ? 'border-[#C6A875]/50 bg-[#C6A875]/20 text-[#C6A875]'
                            : 'border-[#F5F0E8]/[0.1] bg-[#111111] text-[#F5F0E8]/65'
                    }`}
                >
                    {song.album ? 'FLAC 24-bit' : '320kbps'}
                </span>
            </div>

            {/* Global Actions + Custom Slot */}
            <div className="flex items-center gap-1.5">
                <SongActions song={song} />
                {rightSlot}
            </div>

            {/* Duration */}
            <div className="w-12 text-right font-mono text-xs tabular-nums text-[#F5F0E8]/60">
                {formatDuration(song.duration)}
            </div>
        </div>
    );
}