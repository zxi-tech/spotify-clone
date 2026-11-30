import { Link, router, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    AlertCircle,
    Heart,
    ListMusic,
    Music2,
    Pause,
    Play,
    Repeat,
    Repeat1,
    SkipBack,
    SkipForward,
    Trash2,
    Volume2,
    VolumeX,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { formatDuration, usePlayer } from '../../Contexts/PlayerContext';

export default function PlayerBar() {
    const { props } = usePage();
    const user = props.auth?.user;
    const favoriteSongIds = props.auth?.favoriteSongIds || [];

    const {
        queue,
        currentSong,
        currentIndex,
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        repeatMode,
        audioError,
        playSong,
        removeFromQueue,
        togglePlay,
        playNext,
        playPrevious,
        seekTo,
        setVolume,
        toggleMute,
        cycleRepeatMode,
    } = usePlayer();

    const [queueOpen, setQueueOpen] = useState(false);
    const [dragTime, setDragTime] = useState(null);

    const activeTime = dragTime !== null ? dragTime : currentTime;
    const progressPercent = duration > 0 ? Math.min(100, (activeTime / duration) * 100) : 0;
    const isLiked = currentSong ? favoriteSongIds.includes(currentSong.id) : false;

    const handleToggleLike = () => {
        if (!user || !currentSong) return;
        router.post(`/favorites/${currentSong.id}/toggle`, {}, { preserveScroll: true });
    };

    return (
        <>
            {/* Queue Drawer */}
            {queueOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="fixed bottom-24 right-4 z-40 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#C6A875]/25 bg-[#1E1E1E] p-4 shadow-2xl"
                >
                    <div className="mb-3 flex items-center justify-between border-b border-[#F5F0E8]/[0.08] pb-2.5">
                        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5F0E8]">
                            Bitstream Queue ({queue.length})
                        </h3>
                        <button
                            type="button"
                            onClick={() => setQueueOpen(false)}
                            className="rounded-lg p-1 text-[#F5F0E8]/60 hover:bg-[#111111] hover:text-[#F5F0E8]"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    {queue.length > 0 ? (
                        <div className="max-h-72 space-y-1 overflow-y-auto pr-1">
                            {queue.map((item, idx) => {
                                const isActive = idx === currentIndex;
                                return (
                                    <div
                                        key={`${item.id}-${idx}`}
                                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition ${
                                            isActive
                                                ? 'bg-[#C6A875]/15 text-[#C6A875]'
                                                : 'text-[#F5F0E8]/80 hover:bg-[#111111]/70'
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => playSong(item, queue)}
                                            className="min-w-0 flex-1 text-left"
                                        >
                                            <p className="truncate font-semibold">{item.title}</p>
                                            <p className="truncate text-[11px] text-[#F5F0E8]/50">
                                                {item.artists?.map((a) => a.name).join(', ')}
                                            </p>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => removeFromQueue(idx)}
                                            title="Remove from queue"
                                            className="rounded p-1 text-[#F5F0E8]/45 hover:text-rose-400"
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="py-6 text-center text-xs text-[#F5F0E8]/50">
                            Queue is currently empty.
                        </p>
                    )}
                </motion.div>
            )}

            {/* Fixed Bottom Master Transport Bar */}
            <footer className="z-30 flex h-20 items-center justify-between gap-4 border-t border-[#F5F0E8]/[0.08] bg-[#1E1E1E] px-4 lg:px-6">
                {/* Left: Active Track Metadata */}
                <div className="flex w-1/3 min-w-0 items-center gap-3">
                    {currentSong ? (
                        <>
                            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-[#F5F0E8]/[0.12] bg-[#111111]">
                                {currentSong.cover_url ? (
                                    <img
                                        src={currentSong.cover_url}
                                        alt={currentSong.title}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-[#F5F0E8]/40">
                                        <Music2 className="h-5 w-5" />
                                    </div>
                                )}
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={`/songs/${currentSong.slug}`}
                                        className="truncate text-xs font-semibold text-[#F5F0E8] hover:text-[#C6A875] hover:underline"
                                    >
                                        {currentSong.title}
                                    </Link>
                                    {user && (
                                        <button
                                            type="button"
                                            onClick={handleToggleLike}
                                            className={`flex-shrink-0 transition ${
                                                isLiked
                                                    ? 'text-[#C6A875]'
                                                    : 'text-[#F5F0E8]/45 hover:text-[#F5F0E8]'
                                            }`}
                                        >
                                            <Heart
                                                className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`}
                                            />
                                        </button>
                                    )}
                                </div>
                                <p className="truncate text-[11px] text-[#F5F0E8]/60">
                                    {currentSong.artists?.map((a) => a.name).join(', ') ||
                                        'Unknown Artist'}
                                </p>
                                {audioError && (
                                    <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-rose-400">
                                        <AlertCircle className="h-3 w-3 flex-shrink-0" />
                                        {audioError}
                                    </p>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-3 text-[#F5F0E8]/50">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5F0E8]/[0.08] bg-[#111111]">
                                <Music2 className="h-4 w-4 text-[#C6A875]" />
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-xs font-medium text-[#F5F0E8]/80">Standby</p>
                                <p className="font-mono text-[10px] text-[#F5F0E8]/45">
                                    24-BIT / 96KHZ READY
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Center: Transport Controls & Timeline */}
                <div className="flex w-1/3 max-w-xl flex-col items-center gap-1.5">
                    <div className="flex items-center gap-5">
                        {/* Penyeimbang simetris untuk tombol Repeat di kanan */}
                        <span className="hidden w-3.5 sm:inline-block" aria-hidden="true" />

                        <button
                            type="button"
                            onClick={playPrevious}
                            disabled={!currentSong}
                            className="text-[#F5F0E8]/70 transition hover:text-[#F5F0E8] disabled:opacity-30"
                        >
                            <SkipBack className="h-4 w-4" />
                        </button>

                        <motion.button
                            whileHover={{ scale: 1.07 }}
                            whileTap={{ scale: 0.93 }}
                            type="button"
                            onClick={togglePlay}
                            disabled={!currentSong}
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C6A875] text-[#111111] shadow-[0_0_20px_rgba(198,168,117,0.35)] transition hover:bg-[#D4B886] disabled:opacity-40"
                        >
                            {isPlaying ? (
                                <Pause className="h-4 w-4 fill-current" />
                            ) : (
                                <Play className="h-4 w-4 translate-x-[1px] fill-current" />
                            )}
                        </motion.button>

                        <button
                            type="button"
                            onClick={playNext}
                            disabled={!currentSong}
                            className="text-[#F5F0E8]/70 transition hover:text-[#F5F0E8] disabled:opacity-30"
                        >
                            <SkipForward className="h-4 w-4" />
                        </button>

                        <button
                            type="button"
                            onClick={cycleRepeatMode}
                            title={`Repeat: ${repeatMode}`}
                            className={`hidden transition sm:inline-flex ${
                                repeatMode !== 'off'
                                    ? 'text-[#C6A875]'
                                    : 'text-[#F5F0E8]/45 hover:text-[#F5F0E8]'
                            }`}
                        >
                            {repeatMode === 'one' ? (
                                <Repeat1 className="h-3.5 w-3.5" />
                            ) : (
                                <Repeat className="h-3.5 w-3.5" />
                            )}
                        </button>
                    </div>

                    {/* Timeline Seek Slider */}
                    <div className="flex w-full items-center gap-2.5 font-mono text-[10px] tabular-nums text-[#F5F0E8]/55">
                        <span className="w-8 text-right">{formatDuration(activeTime)}</span>
                        <input
                            type="range"
                            min={0}
                            max={duration || 0}
                            step={0.1}
                            value={activeTime}
                            disabled={!currentSong || !duration}
                            onChange={(e) => {
                                const val = parseFloat(e.target.value);
                                setDragTime(val);
                            }}
                            onPointerUp={(e) => {
                                const val = parseFloat(e.currentTarget.value);
                                seekTo(val);
                                setDragTime(null);
                            }}
                            onKeyUp={(e) => {
                                const val = parseFloat(e.currentTarget.value);
                                seekTo(val);
                                setDragTime(null);
                            }}
                            style={{
                                background: `linear-gradient(to right, #C6A875 ${progressPercent}%, #111111 ${progressPercent}%)`,
                            }}
                            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#111111] accent-[#C6A875] disabled:cursor-default"
                        />
                        <span className="w-8">{formatDuration(duration)}</span>
                    </div>
                </div>

                {/* Right: Queue & Gain Control */}
                <div className="flex w-1/3 items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => setQueueOpen((prev) => !prev)}
                        title="Toggle Queue"
                        className={`relative rounded-lg p-2 transition ${
                            queueOpen
                                ? 'bg-[#111111] text-[#C6A875]'
                                : 'text-[#F5F0E8]/65 hover:bg-[#111111]/70 hover:text-[#F5F0E8]'
                        }`}
                    >
                        <ListMusic className="h-4 w-4" />
                        {queue.length > 0 && (
                            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#C6A875] font-mono text-[9px] font-bold text-[#111111]">
                                {queue.length}
                            </span>
                        )}
                    </button>

                    <div className="hidden items-center gap-2 md:flex">
                        <button
                            type="button"
                            onClick={toggleMute}
                            className="text-[#F5F0E8]/65 hover:text-[#F5F0E8]"
                        >
                            {isMuted || volume === 0 ? (
                                <VolumeX className="h-4 w-4 text-rose-400" />
                            ) : (
                                <Volume2 className="h-4 w-4" />
                            )}
                        </button>

                        <input
                            type="range"
                            min={0}
                            max={1}
                            step={0.02}
                            value={isMuted ? 0 : volume}
                            onChange={(e) => setVolume(parseFloat(e.target.value))}
                            className="h-1 w-20 cursor-pointer appearance-none rounded-full bg-[#111111] accent-[#C6A875]"
                        />
                    </div>
                </div>
            </footer>
        </>
    );
}